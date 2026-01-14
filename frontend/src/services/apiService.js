const API_BASE_URL = 'http://localhost:5001/';

// 添加请求超时控制
const fetchWithTimeout = (url, options, timeout = 30000) => {
  return Promise.race([
    fetch(url, options),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('请求超时')), timeout)
    )
  ]);
};

// 通用请求函数
const makeRequest = async (endpoint, method = 'GET', data = null) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  console.log(`📡 API请求: ${method} ${url}`, data);
  
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };
  
  if (data && (method === 'POST' || method === 'PUT')) {
    options.body = JSON.stringify(data);
  }
  
  try {
    const response = await fetchWithTimeout(url, options, 30000);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ HTTP错误 ${response.status}:`, errorText);
      throw new Error(`服务器错误: ${response.status} ${response.statusText}`);
    }
    
    const result = await response.json();
    
    if (!result.success) {
      console.error('❌ API返回错误:', result.error);
      throw new Error(result.error || '请求失败');
    }
    
    console.log('✅ API请求成功:', endpoint);
    return result;
  } catch (error) {
    console.error('❌ API请求错误:', error);
    
    // 提供更友好的错误信息
    let errorMessage = error.message;
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      errorMessage = '无法连接到后端服务，请检查后端是否运行';
    } else if (error.message.includes('请求超时')) {
      errorMessage = '请求超时，请稍后重试';
    }
    
    throw new Error(errorMessage);
  }
};

// API服务对象
export const apiService = {
  // 选择应用
  selectApp: (appName) => makeRequest('/select-app', 'POST', { app_name: appName }),
  
  // 获取隐私政策文本
  getPolicy: () => makeRequest('/get-policy'),
  
  // 通用分析
  analyzeGeneral: () => makeRequest('/analyze-general', 'POST'),
  
  // 个性化分析
  analyzePersonalized: (region, preferences) => 
    makeRequest('/analyze-personalized', 'POST', { region, preferences }),
  
  // 生成报告
  generateReport: (region, preferences) => 
    makeRequest('/generate-report', 'POST', { region, preferences }),
  
  // 获取应用列表（可选，如果你还需要）
  getApps: () => makeRequest('/apps'),
  
  // 获取服务状态
  getStatus: () => makeRequest('/status'),
};

// 检查后端连接
export const checkBackendConnection = async () => {
  try {
    console.log('🔍 检查后端连接...');
    const response = await fetch(`${API_BASE_URL}/status`, {
      method: 'GET',
      timeout: 5000
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ 后端连接成功:', data);
      return {
        connected: true,
        data
      };
    }
    
    console.error('❌ 后端连接失败:', response.status);
    return {
      connected: false,
      error: `后端服务异常: HTTP ${response.status}`
    };
  } catch (error) {
    console.error('❌ 无法连接到后端:', error);
    return {
      connected: false,
      error: `无法连接到后端服务: ${error.message}`
    };
  }
};