"use client";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { categories, cities, items, type Item } from "@/lib/data";
import Card, { icons, price } from "./Card";

const field = "rounded-xl border border-navy/15 bg-white px-3 py-2";

export default function Market({ search = "", place = cities[0], category = "" }: { search?: string; place?: string; category?: string }) {
  const [q, setQ] = useState(search);
  const [city, setCity] = useState(place);
  const [mode, setMode] = useState("all");
  const [cat, setCat] = useState(category);
  const [cond, setCond] = useState("");
  const [max, setMax] = useState("");
  const [open, setOpen] = useState<Item | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const results = items.filter((i) =>
    i.title.toLowerCase().includes(q.trim().toLowerCase()) &&
    (city === cities[0] || i.city === city) &&
    (mode === "all" || (mode === "rent") === Boolean(i.per)) &&
    (!cat || i.category === cat) && (!cond || i.condition === cond) &&
    (!max || i.price <= Number(max)));

  const show = (i: Item) => { setOpen(i); dialog.current?.showModal(); };
  const toResults = () => document.getElementById("listings")?.scrollIntoView();
  const reset = () => { setQ(""); setCity(cities[0]); setMode("all"); setCat(""); setCond(""); setMax(""); };
  const grid = (list: Item[]) => <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">{list.map((i) => <Card key={i.id} item={i} onOpen={show} />)}</div>;
  const nearby = items.filter((i) => i.city === (city === cities[0] ? "Vellore" : city));

  return (
    <>
      <section className="bg-navy text-white"><div className="mx-auto max-w-6xl px-4 pt-10 pb-24">
        <h1 className="text-4xl font-extrabold sm:text-5xl">Everything goes around.</h1>
        <p className="mt-3 text-white/80">Buy, sell and rent with students across India.</p>
      </div></section>

      <div className="relative mx-auto -mt-16 grid max-w-6xl grid-cols-2 gap-3 px-4 sm:grid-cols-4">
        {categories.map((c, n) => { const Icon = icons[n]; return (
          <button key={c} onClick={() => { setCat(c); toResults(); }} className="rounded-xl bg-white p-4 text-left shadow-md hover:shadow-xl">
            <strong className="block">{c}</strong>
            <span className="mt-3 grid h-20 place-items-center rounded-lg bg-navy/5"><Icon size={32} /></span>
          </button>); })}
        <button onClick={() => { setMode("rent"); toResults(); }} className="rounded-xl bg-marigold p-4 text-left font-bold shadow-md">Rent instead of buying</button>
      </div>

      <section id="listings" className="wrap"><h2>Recently listed</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {[["all", "All"], ["buy", "Buy"], ["rent", "Rent"]].map(([v, l]) => <button key={v} aria-pressed={mode === v} onClick={() => setMode(v)} className={mode === v ? "btn" : field}>{l}</button>)}
          <select aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value)} className={field}><option value="">Any category</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>
          <select aria-label="Condition" value={cond} onChange={(e) => setCond(e.target.value)} className={field}><option value="">Any condition</option><option>New</option><option>Like new</option><option>Used</option></select>
          <select aria-label="Location" value={city} onChange={(e) => setCity(e.target.value)} className={field}>{cities.map((c) => <option key={c}>{c}</option>)}</select>
          <input aria-label="Maximum price" type="number" min="0" placeholder="Max ₹" value={max} onChange={(e) => setMax(e.target.value)} className={`${field} w-28`} />
          <button onClick={reset} className="underline">Clear filters</button>
        </div>
        {results.length ? grid(results) : <p className="mt-6">No listings match. Clear the filters to see everything.</p>}
      </section>

      <section className="wrap"><h2>Popular student deals</h2>{grid(items.filter((i) => i.popular))}</section>
      <section className="wrap"><h2>Listings in {city === cities[0] ? "Vellore" : city}</h2>{nearby.length ? grid(nearby) : <p className="mt-4">No sample listings here yet.</p>}</section>

      <dialog ref={dialog} className="m-auto w-[min(28rem,92vw)] rounded-2xl p-6 text-navy backdrop:bg-navy/60">
        {open && <div className="space-y-3">
          <button aria-label="Close" onClick={() => dialog.current?.close()} className="float-right"><X /></button>
          <h3 className="text-xl font-bold">{open.title}</h3><span className="tag">{price(open)}</span>
          <p>{open.about}</p>
          <p className="text-sm">Seller: {open.seller}, {open.city}. Condition: {open.condition}.</p>
          {open.per && <p className="text-sm">Refundable deposit: ₹{open.deposit}. Availability is confirmed with the owner.</p>}
          <p className="rounded-xl bg-navy/5 p-3 text-sm">This is a sample listing. Messaging arrives in a later milestone.</p>
        </div>}
      </dialog>
    </>
  );
}
