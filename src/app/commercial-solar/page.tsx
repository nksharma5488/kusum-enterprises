import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Commercial Solar",
  description: "Commercial and industrial rooftop solar solutions from Kusum Enterprises.",
};

export default function CommercialSolarPage() {
  return (
    <>
      <PageHero
        eyebrow="C&I"
        title="Commercial solar for reliable, lower-cost power"
        description="Offices, retail, warehouses, and small industry units benefit from rooftop solar through reduced demand charges and daytime consumption offsets. We align design with your load profile and roof structural capacity."
        secondaryCta={{ href: "/contact", label: "Request a proposal" }}
      />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="space-y-6 text-base leading-relaxed text-slate-700">
          <h2 className="text-2xl font-semibold text-slate-900">Engineering-led delivery</h2>
          <p>
            Commercial projects often need detailed AC/DC layouts, protection coordination, and
            integration with existing LT panels. We work with licensed electrical practices and support
            DISCOM technical scrutiny where applicable.
          </p>
          <h2 className="text-2xl font-semibold text-slate-900">Operations focus</h2>
          <p>
            We recommend monitoring and periodic cleaning schedules so your plant meets generation
            forecasts. For larger rooftops, we can structure O&M handbooks and escalation paths.
          </p>
          <p>
            <Link href="/on-grid" className="font-semibold text-teal-700 hover:text-teal-900">
              Explore on-grid architecture →
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
