import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Home Solar",
  description: "Residential rooftop solar under PM Surya Ghar with Kusum Interprises.",
};

export default function HomeSolarPage() {
  return (
    <>
      <PageHero
        eyebrow="Residential"
        title="Home solar that fits your roof—and your bill"
        description="We size systems based on your consumption pattern, available shadow-free area, and local DISCOM rules. Eligible customers get guided support for national portal registration and subsidy processing."
        secondaryCta={{ href: "/contact", label: "Book a visit" }}
      />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="space-y-6 text-base leading-relaxed text-slate-700">
          <h2 className="text-2xl font-semibold text-slate-900">What you can expect</h2>
          <p>
            A dedicated coordinator for documentation, a clear single-line diagram, and installation by
            trained crews using verified structures and electrical practices. We explain generation
            expectations season by season so you can plan confidently.
          </p>
          <h2 className="text-2xl font-semibold text-slate-900">Subsidy & net metering</h2>
          <p>
            PM Surya Ghar follows a defined pathway through the national portal and DISCOM approvals. We
            help you prepare inputs and track milestones—final subsidy disbursement timelines depend on
            agency processing.
          </p>
          <p>
            <Link href="/on-grid" className="font-semibold text-teal-700 hover:text-teal-900">
              Learn about on-grid systems →
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
