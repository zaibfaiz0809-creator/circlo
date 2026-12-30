import { BookOpen, Laptop, Shirt, Lamp, Dumbbell, Music, Package } from "lucide-react";
import type { Item } from "@/lib/data";
import { categories } from "@/lib/data";

export const icons = [BookOpen, Laptop, Shirt, Lamp, Dumbbell, Music, Package];
export const price = (i: Item) => `₹${i.price.toLocaleString("en-IN")}${i.per ? ` / ${i.per}` : ""}`;

export default function Card({ item, onOpen }: { item: Item; onOpen: (i: Item) => void }) {
  const Icon = icons[categories.indexOf(item.category)];
  return (
    <button onClick={() => onOpen(item)} className="overflow-hidden rounded-2xl border border-navy/10 bg-white text-left transition hover:-translate-y-1 hover:shadow-lg">
      <div className="grid h-32 place-items-center bg-navy/5"><Icon size={40} className="text-navy/60" /></div>
      <div className="space-y-2 p-4">
        <span className="tag">{price(item)}</span>
        <h3 className="font-semibold leading-snug">{item.title}</h3>
        <p className="text-sm text-navy/60">{item.city}, {item.per ? "for rent" : item.condition}</p>
      </div>
    </button>
  );
}
