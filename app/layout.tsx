import "./globals.css";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata = { title: "Circlo | India's marketplace for students", description: "Buy, sell and rent with other students." };
const nav = [["Buy", "/#listings"], ["Sell", "/info/sell"], ["Rent", "/info/rent"]];
const foot = [["Privacy", "privacy"], ["Terms", "terms"], ["Prohibited items", "prohibited"], ["Contact", "contact"]];

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;800&display=swap" /></head>
      <body>
        <header className="sticky top-0 z-10 border-b border-navy/10 bg-white">
          <nav className="mx-auto flex max-w-6xl items-center gap-5 px-4 py-3">
            <Link href="/" className="mr-auto text-2xl font-extrabold">Circlo</Link>
            {nav.map(([l, h]) => <Link key={l} href={h}>{l}</Link>)}
            <Link href="/info/join" className="btn">Join</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="bg-navy text-white"><div className="wrap flex flex-wrap gap-6">
          <p className="mr-auto">Circlo: India’s marketplace for students.</p>
          {foot.map(([l, s]) => <Link key={s} href={`/info/${s}`}>{l}</Link>)}
        </div></footer>
      </body>
    </html>
  );
}
