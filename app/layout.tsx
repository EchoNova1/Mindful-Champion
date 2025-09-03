import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: process.env.NEXT_PUBLIC_SITE_NAME || 'Mindful Champion',
  description: 'ADHD‑friendly daily focus coach',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Mindful Champion';
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b border-neutral-100">
          <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="font-semibold text-lg">{siteName}</Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/pricing">Pricing</Link>
              <Link href="/app" className="px-3 py-1.5 rounded-full bg-black text-white">Open App</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 py-10 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} {siteName}
        </footer>
      </body>
    </html>
  );
}
