from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json
from pathlib import Path
from config import Config
from openai import OpenAI
import docx
import hashlib
import time

client = OpenAI(
    api_key=Config.OPENAI_API_KEY,
    base_url=Config.OPENAI_BASE_URL
)

app = Flask(__name__)
CORS(app)

# 配置路径
BASE_DIR = Path(__file__).parent
POLICIES_DIR = BASE_DIR / "policies"
CACHE_DIR = BASE_DIR / "cache"
os.makedirs(POLICIES_DIR, exist_ok=True)
os.makedirs(CACHE_DIR, exist_ok=True)

def read_docx(file_path, max_chars=15000):
    """读取docx文件内容，限制最大长度"""
    try:
        doc = docx.Document(file_path)
        full_text = []
        total_chars = 0
        
        for para in doc.paragraphs:
            if para.text.strip():  
                full_text.append(para.text)
                total_chars += len(para.text)
                
                if total_chars > max_chars:
                    print(f"文件过长，截取前{max_chars}字符")
                    break
        
        result = '\n'.join(full_text)
        if len(result) > max_chars:
            result = result[:max_chars] + "...[内容已截断]"
        
        print(f"读取文本长度: {len(result)} 字符")
        return result
    except Exception as e:
        print(f"读取文件失败: {e}")
        return None

def get_cache_key(app_name, content_hash):
    return f"{app_name}_{content_hash}"

def get_cached_result(app_name, content_hash):
    cache_key = get_cache_key(app_name, content_hash)
    cache_file = CACHE_DIR / f"{cache_key}.json"
    
    if cache_file.exists():
        try:
            with open(cache_file, 'r', encoding='utf-8') as f:
                cached_data = json.load(f)
                if time.time() - cached_data.get('timestamp', 0) < 86400:
                    print(f"使用缓存结果: {app_name}")
                    return cached_data['result']
        except:
            pass
    return None

def save_to_cache(app_name, content_hash, result):
    cache_key = get_cache_key(app_name, content_hash)
    cache_file = CACHE_DIR / f"{cache_key}.json"
    
    cache_data = {
        'timestamp': time.time(),
        'app_name': app_name,
        'content_hash': content_hash,
        'result': result
    }
    
    try:
        with open(cache_file, 'w', encoding='utf-8') as f:
            json.dump(cache_data, f, ensure_ascii=False, indent=2)
    except:
        pass

def extract_privacy_info(privacy_text):
    """使用AI提取隐私政策信息"""
    
    system_prompt = """你是一个专业的隐私政策分析专家。请从隐私政策文本中提取结构化信息。
    
    请按照以下JSON格式返回，只返回JSON，不要有其他内容：
    
    {
        "collects": [
            "收集项1",
            "收集项2"
        ],
        "uses": [
            "用途1", 
            "用途2"
        ],
        "storage": [
            "存储位置/方式1",
            "存储位置/方式2"
        ],
        "sharesWith": [
            "共享对象1",
            "共享对象2"
        ],
        "risks": [
            {
                "title": "风险标题",
                "severity": "low/medium/high",
                "description": "风险详细描述",
                "reason": "风险原因分析",
                "suggestion": "改进建议"
            }
        ]
    }
    
    要求：
    1. collects: 列出具体收集的个人数据类型
    2. uses: 列出数据的具体用途
    3. storage: 列出数据存储的位置、时长、方式
    4. sharesWith: 列出数据共享的第三方类型
    5. risks: 基于隐私政策内容，分析3-5个主要隐私风险
    6. severity: low(低), medium(中), high(高) 三档
    7. 所有信息必须直接从文本中提取，不要编造
    8. 使用英文输出，保持术语一致性
    """
    
    try:
        print(f"发送给AI的文本长度: {len(privacy_text)} 字符")
        
        response = client.chat.completions.create(
            model=Config.AI_MODEL,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": privacy_text[:12000]}
            ],
            temperature=Config.OPENAI_TEMPERATURE,
            max_tokens=Config.OPENAI_MAX_TOKENS
        )
        
        result_text = response.choices[0].message.content
        print(f"AI返回文本长度: {len(result_text)} 字符")
        
        import re
        json_match = re.search(r'\{.*\}', result_text, re.DOTALL)
        if json_match:
            result_text = json_match.group()
            print("成功提取JSON格式")
        else:
            print("警告: 未找到JSON格式内容")
        
        return json.loads(result_text)
        
    except json.JSONDecodeError as e:
        print(f"JSON解析错误: {e}")
        return {
            "collects": [],
            "uses": [],
            "storage": [],
            "sharesWith": [],
            "risks": []
        }
    except Exception as e:
        print(f"AI分析失败: {type(e).__name__}: {str(e)}")
        raise

def extract_privacy_info_with_retry(privacy_text, max_retries=3):
    """带重试机制的AI分析"""
    for attempt in range(max_retries):
        try:
            print(f"AI分析尝试 {attempt + 1}/{max_retries}")
            return extract_privacy_info(privacy_text)
        except Exception as e:
            if attempt == max_retries - 1:
                print(f"所有重试失败: {e}")
                raise
            print(f"第{attempt + 1}次尝试失败，{e}，等待重试...")
            time.sleep(2)

def generate_analysis(app_name):
    """生成隐私政策分析"""
    
    # 查找docx文件
    possible_files = [
        POLICIES_DIR / f"{app_name}.docx",
        POLICIES_DIR / f"{app_name}_policy.docx",
        POLICIES_DIR / f"{app_name}_privacy.docx",
        POLICIES_DIR / f"{app_name}_privacy_policy.docx",
        POLICIES_DIR / f"policy_{app_name}.docx",
    ]
    
    docx_file = None
    for file_path in possible_files:
        if file_path.exists():
            docx_file = file_path
            break
    
    if not docx_file:
        docx_files = list(POLICIES_DIR.glob("*.docx"))
        for file in docx_files:
            if app_name.lower() in file.stem.lower():
                docx_file = file
                break
        
        if not docx_file:
            return {"error": f"未找到 {app_name} 的隐私政策文件"}
    
    print(f"分析文件: {docx_file}")
    privacy_text = read_docx(docx_file)
    if not privacy_text:
        return {"error": "无法读取文件内容"}
    
    content_hash = hashlib.md5(privacy_text.encode()).hexdigest()[:8]
    
    cached_result = get_cached_result(app_name, content_hash)
    if cached_result:
        return cached_result
    
    print(f"开始AI分析: {app_name}")
    analysis_result = extract_privacy_info_with_retry(privacy_text)
    
    result = {
        "app_name": app_name,
        "file_name": docx_file.name,
        "analysis_date": time.strftime("%Y-%m-%d %H:%M:%S"),
        "data": analysis_result
    }
    
    save_to_cache(app_name, content_hash, result)
    
    return result

# ========== API端点 ==========

@app.route('/api/analyze', methods=['POST'])
def analyze_policy():
    """分析隐私政策 - 主端点"""
    try:
        if not request.is_json:
            return jsonify({"error": "Content-Type必须是application/json"}), 400

        data = request.get_json()
        app_name = data.get('app_name', '').strip()
        print(f"app_name: '{app_name}'")

        if not app_name:
            return jsonify({"error": "app_name is required"}), 400

        result = generate_analysis(app_name)
        
        # 如果返回错误
        if "error" in result:
            return jsonify({
                "success": False,
                "error": result["error"]
            }), 400
        
        # 成功响应 - 匹配前端数据结构
        return jsonify({
            "success": True,
            "extractedInfo": {
                "collects": result.get("data", {}).get("collects", []),
                "uses": result.get("data", {}).get("uses", []),
                "storage": result.get("data", {}).get("storage", []),
                "sharesWith": result.get("data", {}).get("sharesWith", [])  # 注意是驼峰
            },
            "generalRisks": result.get("data", {}).get("risks", [])
        })
        
    except Exception as e:
        print(f"异常: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@app.route('/api/list_policies', methods=['GET'])
def list_policies():
    """列出所有可用的隐私政策文件"""
    try:
        policies = []
        for file_path in POLICIES_DIR.glob("*.docx"):
            policies.append({
                "name": file_path.stem,
                "filename": file_path.name,
                "size": os.path.getsize(file_path)
            })
        
        return jsonify({
            "count": len(policies),
            "policies": policies
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/test', methods=['GET'])
def test_api():
    """测试端点"""
    return jsonify({
        "status": "ok",
        "config": {
            "model": Config.AI_MODEL,
            "policies_dir": str(POLICIES_DIR),
            "openai_configured": bool(Config.OPENAI_API_KEY)
        }
    })

@app.route('/test-page')
def test_page():
    """提供一个测试页面"""
    return '''
    <!DOCTYPE html>
    <html>
    <head><title>测试页面</title></head>
    <body>
        <h1>测试隐私政策分析</h1>
        <input type="text" id="appName" placeholder="应用名称" value="tiktok">
        <button onclick="analyze()">分析</button>
        <pre id="result" style="border:1px solid #ccc; padding:10px;"></pre>
        <script>
            async function analyze() {
                const appName = document.getElementById('appName').value;
                const resultDiv = document.getElementById('result');
                resultDiv.innerHTML = '分析中...';
                
                try {
                    const response = await fetch('/api/analyze', {
                        method: 'POST',
                        headers: {'Content-Type': 'application/json'},
                        body: JSON.stringify({ app_name: appName })
                    });
                    const data = await response.json();
                    resultDiv.innerHTML = JSON.stringify(data, null, 2);
                } catch (error) {
                    resultDiv.innerHTML = '错误: ' + error.message;
                }
            }
        </script>
    </body>
    </html>
    '''

# ========== 主程序 ==========
if __name__ == '__main__':
    # 验证配置
    Config.validate()
    
    print("=" * 50)
    print(f"隐私政策分析系统启动")
    print(f"服务地址: http://{Config.HOST}:{Config.PORT}")
    print(f"AI模型: {Config.AI_MODEL}")
    print(f"策略文件目录: {POLICIES_DIR}")
    print("=" * 50)
    
    # 列出可用文件
    docx_files = list(POLICIES_DIR.glob("*.docx"))
    print(f"找到 {len(docx_files)} 个策略文件:")
    for file in docx_files:
        print(f"  - {file.name}")
    
    app.run(host=Config.HOST, port=Config.PORT, debug=Config.DEBUG)