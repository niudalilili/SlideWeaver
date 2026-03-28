const axios = require('axios');
require('dotenv').config();

async function testAPI() {
  console.log('测试 Qwen API 连接...\n');
  console.log('API Key:', process.env.QWEN_API_KEY ? '已配置' : '未配置');
  console.log('API URL: https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions\n');
  
  try {
    const response = await axios.post(
      'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
      {
        model: 'qwen-turbo',
        messages: [
          {
            role: 'user',
            content: '你好，请用一句话介绍你自己'
          }
        ],
        temperature: 0.7,
        max_tokens: 100
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.QWEN_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    console.log('✅ API 调用成功！');
    console.log('响应:', response.data.choices[0].message.content);
  } catch (error) {
    console.error('❌ API 调用失败');
    if (error.response) {
      console.error('状态码:', error.response.status);
      console.error('错误信息:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.error('错误:', error.message);
    }
  }
}

testAPI();
