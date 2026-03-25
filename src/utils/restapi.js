
import {getPreviousResponseId, updatePreviousResponseId} from './responseID'
import { addConversationRecord } from '../utils/conversationHistory';

const API_KEY = 'f6035174-19cb-496c-897d-bf8aa88b7681';
const API_URL = 'https://ark.cn-beijing.volces.com/api/v3/responses';


const DEFAULT_SIGNAL = new AbortController().signal;
// 调用大模型API
export const callLLM = async (abortSignal = DEFAULT_SIGNAL) => {
  const previous_response_id = getPreviousResponseId()
  const payload = {
    model: 'doubao-seed-2-0-mini-260215',
    stream: false,
    thinking: {
        type: 'disabled',
    },
    input: `请总结一下之前的对话 并用以下JSON格式返回：
    {
      "score": "评分（如：75分）",
      "good": "用户强项总结",
      "bad": "用户弱项总结",
      "suggest": "改进方法建议"
    } `
  };

  if (previous_response_id) {
      payload.previous_response_id = previous_response_id;
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
    signal: abortSignal
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json();
};

// 流式调用大模型API
export const callLLMStream = async (message, scene, persona, abortSignal = DEFAULT_SIGNAL) => {
  const previous_response_id = getPreviousResponseId()
  
  const message1 = '您好'
  const SYSTEM_PROMPT = `这是一个客户销售训练系统，你来模拟客户，用户作为销售来与你洽谈。模拟场景: ${scene.name}, 目标: ${scene.goal}\n客户类型: ${persona.name}, 语气: ${persona.tone}\n开场白: ${scene.opening || '您好'}`
  const payload = {
    model: 'doubao-seed-2-0-mini-260215',
    input: [
        { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          {
            type: 'input_text',
            text: `用户输入: ${message || message1}`
          }
        ]
      }
    ],
    stream: true,
    thinking: {
        type: 'disabled',
    }
  };

  if (previous_response_id) {
      payload.previous_response_id = previous_response_id;
  }

  addConversationRecord({ sender: 'user', text: message })

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
    signal: abortSignal
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.body;
};

// 处理流式响应数据
export const handleStreamResponse = async (responseBody, onChunk) => {
  const reader = responseBody.getReader();
  const decoder = new TextDecoder();
  let fullText = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split('\n').filter(Boolean);

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;
      const jsonStr = line.replace('data: ', '');
      if (jsonStr === '[DONE]') continue;

      try {
        const data = JSON.parse(jsonStr);
        if (data.type === 'response.output_text.delta') {
          const delta = data.delta || '';
          fullText += delta;
          onChunk?.(fullText, delta);
        }
        if (data.type === 'response.completed') {
          updatePreviousResponseId(data.response.id)
          addConversationRecord({ sender: 'ai', text: data.response.output[0].content[0]?.text })
        }
      } catch (error) {
        console.error('解析流式数据错误:', error);
      }
    }
  }
  return fullText;
};
