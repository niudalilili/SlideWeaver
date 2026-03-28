const express = require('express');
const multer = require('multer');
const axios = require('axios');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.txt', '.md', '.markdown'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext) || file.mimetype.startsWith('text/')) {
      cb(null, true);
    } else {
      cb(new Error('只支持 TXT 和 Markdown 文件'));
    }
  }
});

async function callQwenAPI(content, style = 'industrial') {
  const stylePrompts = {
    industrial: '工业科技风格，简洁有力，适合技术文档',
    minimal: '极简风格，留白充足，适合商务演示',
    educational: '教育风格，生动形象，适合教学课件'
  };

  const prompt = `你是一位专业的 PPT 设计专家。请将以下文档内容转换为高质量的 PPT 幻灯片。

【风格要求】${stylePrompts[style] || stylePrompts.industrial}

【幻灯片结构要求】
每页幻灯片必须包含：
1. 核心结论（summary）：一句话概括本页核心观点，放在最前面
2. 关键要点（points）：3-5 条简洁有力的要点，每条不超过 15 字
3. 实例/类比（example）：一个具体的例子或类比，帮助理解（可选）
4. 备注（notes）：演讲者备注，补充说明或扩展信息

【输出格式】
以纯 JSON 格式返回，不要有任何 markdown 标记：
{
  "slides": [
    {
      "title": "幻灯片标题（简洁有力）",
      "summary": "核心结论：一句话概括",
      "points": ["要点 1", "要点 2", "要点 3", "要点 4"],
      "example": "具体例子或类比",
      "notes": "演讲者备注信息"
    }
  ]
}

【内容要求】
- 生成 6-10 页幻灯片
- 每页标题要吸引人，避免平淡
- 要点要具体、 actionable，避免空泛
- 适当使用类比让复杂概念易懂
- 保持逻辑连贯，有起承转合

文档内容：
${content}

请生成专业 PPT 结构（JSON 格式）：`;

  try {
    const response = await axios.post(
      'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
      {
        model: 'qwen-plus',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.QWEN_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Qwen API 调用失败:', error.response?.data || error.message);
    if (error.response) {
      console.error('错误详情:', JSON.stringify(error.response.data, null, 2));
    }
    throw new Error('AI 处理失败，请检查 API Key 和网络连接');
  }
}

app.post('/api/convert', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '请上传文件' });
    }

    const style = req.body.style || 'industrial';
    const content = req.file.buffer.toString('utf-8');
    console.log('收到文件，长度:', content.length);
    console.log('风格:', style);
    console.log('开始调用 Qwen API...');

    const aiResponse = await callQwenAPI(content, style);
    
    console.log('AI 响应:', aiResponse.substring(0, 200) + '...');
    
    let slidesData;
    try {
      const cleanedResponse = aiResponse.replace(/```json\s*|\s*```/g, '').trim();
      slidesData = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error('JSON 解析失败:', parseError);
      console.log('AI 返回内容:', aiResponse);
      throw new Error('AI 返回的数据格式不正确');
    }

    res.json(slidesData);
  } catch (error) {
    console.error('转换失败:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: '服务运行正常' });
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log('请确保在 .env 文件中配置了 QWEN_API_KEY');
});
