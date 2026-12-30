import "./globals.css";
import Link from "next/link";
import { Search } from "lucide-react";
import { categories, cities } from "@/lib/data";
import type { ReactNode } from "react";

export const metadata = { title: "Circlo | India's marketplace for students", description: "Buy, sell and rent with other students." };
const foot = [["Privacy", "privacy"], ["Terms", "terms"], ["Prohibited items", "prohibited"], ["Contact", "contact"]];

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;800&display=swap" /></head>
      <body>
        <header className="bg-navy text-white sm:sticky sm:top-0 sm:z-10">
          <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3">
            <Link href="/" className="text-2xl font-extrabold">Circlo</Link>
            <form action="/#listings" className="order-last flex w-full overflow-hidden rounded-lg bg-white text-navy md:order-none md:w-auto md:flex-1">
              <select name="city" aria-label="Location" className="border-r border-navy/15 bg-navy/5 px-2">{cities.map((c) => <option key={c}>{c}</option>)}</select>
              <input name="q" aria-label="Search Circlo" placeholder="Search Circlo" className="min-w-0 flex-1 px-3 py-2" />
              <button aria-label="Search" className="bg-marigold px-4"><Search size={20} /></button>
            </form>
            <Link href="/info/join" className="ml-auto">Sign in</Link>
            <Link href="/info/sell" className="btn">Sell</Link>
          </nav>
          <div className="flex gap-5 overflow-x-auto whitespace-nowrap border-t border-white/15 px-4 py-2 text-sm">
            <Link href="/info/rent">Rent</Link>
            {categories.map((c, n) => <a key={c} href={`/?cat=${n}#listings`}>{c}</a>)}
          </div>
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
