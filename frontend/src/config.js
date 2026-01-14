export const config = {
  api: {
    baseUrl: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5004/',
    timeout: 30000, // 30秒超时
  },
  
  apps: {
    defaultApp: 'TikTok',
    availableApps: ['TikTok', 'LINE', 'Amazon']
  },
  
  regions: {
    default: '日本',
    available: ['日本', '欧盟', '美国加州', '中国', '韩国', '新加坡']
  },
  
  preferences: {
    available: [
      { id: 'photo', label: '拍照/上传照片', icon: '📷' },
      { id: 'post', label: '发布帖子/内容', icon: '📝' },
      { id: 'chat', label: '聊天/私信', icon: '💬' },
      { id: 'shop', label: '在线购物', icon: '🛒' },
      { id: 'location', label: '位置服务', icon: '📍' },
      { id: 'video', label: '视频通话', icon: '🎥' }
    ]
  },
  
  ui: {
    loadingDelay: 1500, // 加载延迟
    animationDuration: 300,
  }
};

export default config;