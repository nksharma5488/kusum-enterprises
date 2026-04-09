import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Off-Grid Solar",
  description: "Battery-based off-grid solar systems with Kusum Enterprises.",
};

export default function OffGridPage() {
  return (
    <>
      <PageHero
        eyebrow="Standalone"
        title="Off-grid solar: energy independence with storage"
        description="Off-grid systems combine solar panels, charge controllers, battery banks, and inverters to serve loads without relying on the utility grid. Proper sizing is critical—especially for monsoon weeks and seasonal variation."
        secondaryCta={{ href: "/contact", label: "Discuss battery sizing" }}
      />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="space-y-6 text-base leading-relaxed text-slate-700">
          <h2 className="text-2xl font-semibold text-slate-900">When off-grid makes sense</h2>
          <p>
            Remote sites, weak grid areas, or dedicated backup loads can benefit from off-grid design. We
            balance upfront battery costs with depth-of-discharge limits and expected cycle life.
          </p>
          <h2 className="text-2xl font-semibold text-slate-900">Hybrid options</h2>
          <p>
            Many customers choose grid-tied solar for savings and add selective battery backup for
            critical circuits—an approach worth comparing with pure off-grid for cost and maintenance.
          </p>
          <p>
            <Link href="/on-grid" className="font-semibold text-teal-700 hover:text-teal-900">
              Back to on-grid overview →
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
