import type { GLMRequest, GLMResponse, GLMError, GLMMessage } from '@/types/chat';

// API 配置
const GLM_API_URL = process.env.GLM_API_URL || 'https://open.bigmodel.cn/api/paas/v4/chat/completions';
const GLM_API_KEY = process.env.GLM_API_KEY || '';
const GLM_MODEL = process.env.GLM_MODEL || 'glm-4-flash';

/**
 * GLM API 客户端
 * 智谱AI GLM-4 对话补全 API 封装
 */
export class GLMClient {
  private apiKey: string;
  private baseUrl: string;
  private model: string;

  constructor(apiKey?: string, baseUrl?: string, model?: string) {
    this.apiKey = apiKey || GLM_API_KEY;
    this.baseUrl = baseUrl || GLM_API_URL;
    this.model = model || GLM_MODEL;

    if (!this.apiKey) {
      console.warn('⚠️ GLM API Key not configured. Please set GLM_API_KEY in .env.local');
    }
  }

  /**
   * 发送聊天请求
   */
  async chat(messages: GLMMessage[], options?: Partial<GLMRequest>): Promise<GLMResponse> {
    if (!this.apiKey) {
      throw new Error('GLM API Key is required. Please set GLM_API_KEY in .env.local');
    }

    const requestBody: GLMRequest = {
      model: this.model,
      messages,
      temperature: options?.temperature ?? 0.9,
      max_tokens: options?.max_tokens ?? 1024,
      stream: false,
      ...options,
    };

    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData: GLMError = await response.json();
        throw new Error(errorData.error?.message || `API Error: ${response.status}`);
      }

      const data: GLMResponse = await response.json();
      return data;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Unknown error occurred while calling GLM API');
    }
  }

  /**
   * 简化的聊天方法
   */
  async sendMessage(
    userMessage: string, 
    systemPrompt?: string,
    conversationHistory?: GLMMessage[]
  ): Promise<string> {
    const messages: GLMMessage[] = [];

    // 添加系统提示
    if (systemPrompt) {
      messages.push({ role: 'system', content: systemPrompt });
    }

    // 添加历史消息
    if (conversationHistory) {
      messages.push(...conversationHistory);
    }

    // 添加用户消息
    messages.push({ role: 'user', content: userMessage });

    const response = await this.chat(messages);
    return response.choices[0]?.message?.content || '';
  }
}

// 默认客户端实例
export const glmClient = new GLMClient();

/**
 * 提取情绪分数
 * 从回复中解析情绪标记，格式: [EMOTION:0-3]
 */
export function extractSentimentScore(text: string): number {
  const emotionMatch = text.match(/\[EMOTION:\s*([0-3])\]/);
  if (emotionMatch) {
    return parseInt(emotionMatch[1], 10);
  }
  return 1; // 默认平静
}

/**
 * 清理情绪标记
 * 从文本中移除情绪标记
 */
export function cleanEmotionTag(text: string): string {
  return text.replace(/\[EMOTION:\s*[0-3]\]\s*/g, '').trim();
}

/**
 * 生成唯一 ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}