import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Our Offering",
  description: "Explore Kusum Interprises rooftop solar offerings for homes and businesses.",
};

const cards = [
  {
    title: "Home Solar",
    href: "/home-solar",
    body: "Residential rooftop systems with subsidy-aligned proposals and net metering support.",
  },
  {
    title: "Commercial Solar",
    href: "/commercial-solar",
    body: "C&I-scale rooftops with load analysis, structural review, and performance reporting.",
  },
  {
    title: "Solar Solutions",
    href: "/solar-solutions",
    body: "Compare on-grid and off-grid architectures—choose what matches your reliability needs.",
  },
];

export default function OurOfferingPage() {
  return (
    <>
      <PageHero
        eyebrow="Offerings"
        title="Everything you need to go solar—under one roof"
        description="From first conversation to commissioning, we package engineering, procurement, installation, and documentation so your PM Surya Ghar journey stays on track."
      />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-200 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold text-slate-900">{c.title}</h2>
              <p className="mt-3 flex-1 text-slate-600">{c.body}</p>
              <span className="mt-6 text-sm font-semibold text-teal-700">Open page →</span>
            </Link>
          ))}
        </div>
        <div className="mt-12 rounded-2xl border border-teal-100 bg-teal-50/50 p-8">
          <h3 className="text-lg font-semibold text-slate-900">Typical project flow</h3>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
            <li>Site survey and shadow-free area mapping</li>
            <li>System sizing and financial summary (with subsidy notes)</li>
            <li>Agreement, advance, and material dispatch</li>
            <li>Installation, inspection, net meter, and handover</li>
          </ol>
        </div>
      </div>
    </>
  );
}
