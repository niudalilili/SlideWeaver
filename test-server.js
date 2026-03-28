const axios = require('axios');

async function testServer() {
  try {
    console.log('测试服务器健康检查...');
    const response = await axios.get('http://localhost:3000/health');
    console.log('✅ 服务器响应:', response.data);
  } catch (error) {
    console.error('❌ 服务器连接失败:', error.message);
  }
  
  try {
    console.log('\n测试首页访问...');
    const response = await axios.get('http://localhost:3000/');
    console.log('✅ 首页访问成功，状态码:', response.status);
    console.log('页面大小:', response.data.length, '字节');
  } catch (error) {
    console.error('❌ 首页访问失败:', error.message);
  }
}

testServer();
