import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Daily Focus Coach for ADHD minds</h1>
        <p className="mt-4 text-neutral-600">Turn overwhelm into a 3‑step plan. Break tasks down, schedule short blocks, and get gentle nudges to finish. Built with GPT—so it adapts to how your brain works.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/app" className="px-4 py-2 rounded-xl bg-black text-white">Try the App</Link>
          <Link href="/pricing" className="px-4 py-2 rounded-xl border">See Pricing</Link>
        </div>
      </div>
      <div className="card p-6">
        <h3 className="font-semibold text-lg">What it does</h3>
        <ul className="mt-3 space-y-2 text-sm text-neutral-700 list-disc pl-5">
          <li>Summarizes your day into 3 priorities</li>
          <li>Breaks big tasks into tiny steps</li>
          <li>Creates short, realistic focus blocks</li>
          <li>Checks in and helps you refocus</li>
        </ul>
      </div>
    </section>
  );
}
