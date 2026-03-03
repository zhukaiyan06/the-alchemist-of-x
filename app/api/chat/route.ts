import { NextRequest, NextResponse } from 'next/server';
import type { GLMMessage } from '@/types/chat';
import { ELON_MUSK_SYSTEM_PROMPT } from '@/lib/constants';

const GLM_API_URL = process.env.GLM_API_URL || 'https://open.bigmodel.cn/api/paas/v4/chat/completions';
const GLM_API_KEY = process.env.GLM_API_KEY || '';
const GLM_MODEL = process.env.GLM_MODEL || 'glm-4-flash';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, history } = body as { message: string; history?: GLMMessage[] };

    if (!GLM_API_KEY) {
      return NextResponse.json(
        { error: 'GLM API Key not configured' },
        { status: 500 }
      );
    }

    // 构建消息数组
    const messages: GLMMessage[] = [
      { role: 'system', content: ELON_MUSK_SYSTEM_PROMPT },
    ];

    // 添加历史消息
    if (history && history.length > 0) {
      messages.push(...history);
    }

    // 添加用户消息
    messages.push({ role: 'user', content: message });

    // 调用 GLM API
    const response = await fetch(GLM_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GLM_API_KEY}`,
      },
      body: JSON.stringify({
        model: GLM_MODEL,
        messages,
        temperature: 0.9,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('GLM API Error:', errorData);
      return NextResponse.json(
        { error: errorData.error?.message || 'API request failed' },
        { status: response.status }
      );
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || '';

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}