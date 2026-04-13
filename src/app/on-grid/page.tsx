import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "On-Grid Solar",
  description: "Grid-connected rooftop solar and net metering with Kusum Interprises.",
};

export default function OnGridPage() {
  return (
    <>
      <PageHero
        eyebrow="Grid-connected"
        title="On-grid solar: export surplus, import when needed"
        description="On-grid systems use solar inverters tied to your utility supply. When generation exceeds load, energy flows to the grid; at night or on cloudy hours, you draw from the grid. Savings depend on tariff slabs, export rules, and plant performance."
        secondaryCta={{ href: "/contact", label: "Check feasibility" }}
      />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="space-y-6 text-base leading-relaxed text-slate-700">
          <h2 className="text-2xl font-semibold text-slate-900">How net metering helps</h2>
          <p>
            A bidirectional meter records import and export. Billing is based on net consumption over a
            defined period—subject to your state&apos;s regulations and DISCOM procedures.
          </p>
          <h2 className="text-2xl font-semibold text-slate-900">During a grid outage</h2>
          <p>
            Standard on-grid inverters shut down for safety when the grid fails—so rooftop solar alone
            won&apos;t power your home during blackouts unless you add approved backup or storage
            solutions.
          </p>
          <p>
            <Link href="/off-grid" className="font-semibold text-teal-700 hover:text-teal-900">
              Compare with off-grid →
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
