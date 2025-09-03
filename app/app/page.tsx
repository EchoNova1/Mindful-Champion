"use client";
import { useEffect, useState } from 'react';

type Role = 'user' | 'assistant';
interface Msg { role: Role; content: string }

export default function AppPage() {
  const [input, setInput] = useState('');
  const [stream, setStream] = useState('');
  const [messages, setMessages] = useState<Msg[]>([]);
  const [access, setAccess] = useState(false);
  const [code, setCode] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = localStorage.getItem('mc_access_v1');
    if (saved === '1') setAccess(true);
  }, []);

  async function unlock() {
    const res = await fetch('/api/check-access', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    });
    const ok = await res.json();
    if (ok?.authorized) {
      localStorage.setItem('mc_access_v1', '1');
      setAccess(true);
    } else {
      alert('Invalid code.');
    }
  }

  async function sendMessage() {
    if (!input.trim()) return;
    const next: Msg[] = [...messages, { role: 'user', content: input }];
    setMessages(next);
    setInput('');
    setStream('');

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: next })
    });
    if (!res.body) return;

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let full = '';

    // Stream tokens in
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);
      full += chunk;
      setStream(prev => prev + chunk);
    }

    setMessages(prev => [...prev, { role: 'assistant', content: full }]);
    setStream('');
  }

  if (!access) {
    return (
      <div className="max-w-md mx-auto card p-6">
        <h2 className="text-xl font-bold">Enter Access Code</h2>
        <p className="text-sm text-neutral-600 mt-2">Paste the code shown after checkout to unlock the app.</p>
        <div className="mt-4 flex gap-2">
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="ACCESS_CODE" className="flex-1 border rounded-xl px-3 py-2" />
          <button onClick={unlock} className="px-4 py-2 rounded-xl bg-black text-white">Unlock</button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <div className="card p-4">
        <h2 className="text-xl font-bold">Daily Focus Coach</h2>
        <p className="text-sm text-neutral-600">Tell me what’s on your plate. I’ll return 3 priorities, break tasks, and schedule short focus blocks.</p>
      </div>

      <div className="card p-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'text-right' : ''}>
            <div className={`inline-block px-3 py-2 rounded-2xl ${m.role === 'user' ? 'bg-black text-white' : 'bg-neutral-100'}`}>
              {m.content}
            </div>
          </div>
        ))}
        {stream && (
          <div>
            <div className="inline-block px-3 py-2 rounded-2xl bg-neutral-100 whitespace-pre-wrap">{stream}</div>
          </div>
        )}
        <div className="flex gap-2 pt-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., I have 6 things and I’m overwhelmed."
            className="flex-1 border rounded-xl px-3 py-2"
            onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(); }}
          />
          <button onClick={sendMessage} className="px-4 py-2 rounded-xl bg-black text-white">Send</button>
        </div>
      </div>
    </div>
  );
}
