// AI服务

// 发送AI请求
export async function sendAiRequest(messages: Array<{
  role: 'user' | 'assistant';
  content: string;
}>) {
  try {
    // 这里使用模拟响应，实际部署时需要替换为真实的Cloudflare Workers URL
    // const response = await fetch('https://your-worker.cloudflareworkers.com/', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json'
    //   },
    //   body: JSON.stringify({ messages })
    // });
    // const data = await response.json();
    // return data.choices[0].message.content;

    // 模拟响应
    return new Promise((resolve) => {
      setTimeout(() => {
        const responses = [
          "我是你的AI数据分析教练。我不会直接给你完整代码，而是帮助你思考。你遇到了什么问题？",
          "让我分析一下：你的代码可能存在以下问题...",
          "考虑使用pandas的groupby功能来处理这个问题",
          "数据清洗是关键，确保你的数据格式正确",
          "尝试使用matplotlib创建可视化来更好地理解数据"
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        resolve(randomResponse);
      }, 1000);
    });
  } catch (error) {
    console.error('AI请求失败:', error);
    return '抱歉，AI服务暂时不可用，请稍后再试。';
  }
}
