import OpenAI from 'openai';
import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: Request) {
  const body = await req.json();
  const userMessages = (body?.messages || []).slice(-12);

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const sys = {
    role: 'system' as const,
    content: process.env.SYSTEM_PROMPT || 'You are Mindful Champion, a concise ADHD-friendly focus coach.'
  };

  const res = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [sys, ...userMessages],
    stream: true,
    temperature: 0.5,
  });

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      for await (const chunk of res) {
        const delta = chunk.choices?.[0]?.delta?.content || '';
        if (delta) controller.enqueue(encoder.encode(delta));
      }
      controller.close();
    }
  });

  return new NextResponse(stream, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
