import { notFound } from "next/navigation";

const pages: Record<string, [string, string]> = {
  sell: ["Sell on Peerly", "Selling is not open yet. Accounts, photo uploads and publishing come with the Supabase milestones."],
  rent: ["Rent on Peerly", "Browse sample rentals using the Rent filter on the homepage. Creating rental listings is not open yet."],
  join: ["Join Peerly", "Sign up is not open yet. It will include student and institution verification."],
  privacy: ["Privacy", "Draft: this demo collects no data. A reviewed policy is needed before launch."],
  terms: ["Terms", "Draft: this is a demo with sample listings. Reviewed terms are needed before launch."],
  prohibited: ["Prohibited items", "Draft: weapons, drugs, alcohol, tobacco, stolen goods, exam papers and ID documents are not allowed."],
  contact: ["Contact", "A support email will be added before launch."],
};

export default async function Info({ params }: { params: Promise<{ slug: string }> }) {
  const page = pages[(await params).slug];
  if (!page) notFound();
  return <section className="wrap min-h-[60vh]"><h2>{page[0]}</h2><p className="mt-4 max-w-xl">{page[1]}</p></section>;
}
