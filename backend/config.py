import os
from dotenv import load_dotenv
from typing import Set

load_dotenv()

class Config:
    """精简配置类"""
    
    # ========== Flask 基础配置 ==========
    SECRET_KEY = os.getenv('FLASK_SECRET_KEY', 'dev-secret-key-change-this')
    DEBUG = os.getenv('FLASK_DEBUG', 'True').lower() == 'true'
    HOST = os.getenv('FLASK_HOST', '0.0.0.0')
    PORT = int(os.getenv('FLASK_PORT', '5004'))
    
    # ========== 文件上传配置 ==========
    MAX_CONTENT_LENGTH = int(os.getenv('MAX_CONTENT_LENGTH', '52428800'))
    UPLOAD_FOLDER = os.getenv('UPLOAD_FOLDER', './uploads')
    
    @staticmethod
    def get_allowed_extensions() -> Set[str]:
        extensions_str = os.getenv('ALLOWED_EXTENSIONS', 'docx,pdf,txt,md')
        return set(ext.lower() for ext in extensions_str.split(','))
    
    MAX_FILES_PER_REQUEST = int(os.getenv('MAX_FILES_PER_REQUEST', '10'))
    
    # ========== OpenAI 配置 ==========
    OPENAI_API_KEY = os.getenv('OPENAI_API_KEY', '')
    OPENAI_BASE_URL = os.getenv('OPENAI_BASE_URL', 'https://api.chatanywhere.org/v1')
    AI_MODEL = os.getenv('AI_MODEL', 'gpt-4o-mini')
    OPENAI_TIMEOUT = int(os.getenv('OPENAI_TIMEOUT', '30'))
    OPENAI_MAX_TOKENS = int(os.getenv('OPENAI_MAX_TOKENS', '2000'))
    OPENAI_TEMPERATURE = float(os.getenv('OPENAI_TEMPERATURE', '0.7'))
    
    @classmethod
    def validate(cls) -> None:
        """必要的配置验证"""
        if not cls.OPENAI_API_KEY:
            raise ValueError("OPENAI_API_KEY 未设置")
        
        # 确保上传目录存在
        os.makedirs(cls.UPLOAD_FOLDER, exist_ok=True)
        
        # 简单验证API密钥格式
        if cls.OPENAI_API_KEY and not cls.OPENAI_API_KEY.startswith('sk-'):
            print("警告: OPENAI_API_KEY 格式可能不正确")
    
    @classmethod
    def get_openai_kwargs(cls) -> dict:
        """获取OpenAI客户端参数"""
        return {
            'api_key': cls.OPENAI_API_KEY,
            'base_url': cls.OPENAI_BASE_URL,
            'timeout': cls.OPENAI_TIMEOUT
        }
    
config = Config()

# 开发环境配置
class DevelopmentConfig(Config):
    DEBUG = True
    TESTING = False


# 生产环境配置
class ProductionConfig(Config):
    DEBUG = False
    TESTING = False