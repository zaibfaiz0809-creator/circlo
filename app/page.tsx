import Link from "next/link";
import Market from "@/components/Market";

const steps = [["List it", "Add photos, a price and the condition."], ["Agree", "Chat with another student and settle the details."], ["Meet", "Hand over in a public campus spot."]];

export default function Home() {
  return (
    <>
      <Market />
      <section className="wrap"><h2>How Circlo works</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-3">{steps.map(([t, d], n) => <li key={t}><strong>{n + 1}. {t}</strong><p>{d}</p></li>)}</ol>
      </section>
      <section className="wrap"><h2>Stay safe</h2>
        <p className="mt-4 max-w-2xl">Meet in public, check items before paying, and never share OTPs. If you are under 18, involve a parent or guardian before you buy, sell, rent or meet anyone.</p>
      </section>
      <section className="wrap"><h2>Join as a student</h2>
        <p className="my-4">Accounts and student verification are coming soon.</p>
        <Link href="/info/join" className="btn">See what’s planned</Link>
      </section>
    </>
  );
}
