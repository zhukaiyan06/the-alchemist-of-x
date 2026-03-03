import type { SentimentScore } from './sentiment';

// 聊天消息类型
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sentimentScore?: SentimentScore;
}

// GLM API 请求类型
export interface GLMRequest {
  model: string;
  messages: GLMMessage[];
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
}

export interface GLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

// GLM API 响应类型
export interface GLMResponse {
  id: string;
  created: number;
  model: string;
  choices: GLMChoice[];
  usage: GLMUsage;
}

export interface GLMChoice {
  index: number;
  message: GLMMessage;
  finish_reason: string;
}

export interface GLMUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

// GLM 错误响应
export interface GLMError {
  error: {
    message: string;
    type: string;
    code: string;
  };
}

// 聊天状态
export type ChatStatus = 'idle' | 'loading' | 'error' | 'success';

// 聊天 Hook 返回类型
export interface UseGLMChatReturn {
  messages: ChatMessage[];
  status: ChatStatus;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  clearMessages: () => void;
  isLoading: boolean;
}