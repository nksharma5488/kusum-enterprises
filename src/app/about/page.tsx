import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Kusum Interprises—your PM Surya Ghar solar partner.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title="Solar with integrity, built for Indian rooftops"
        description="Kusum Interprises is a solar vendor under PM Surya Ghar Yojana. We design and deliver rooftop solar systems for homes and businesses—with clear communication, safe installation, and long-term support."
        primaryCta={{ href: "/contact", label: "Get in touch" }}
        secondaryCta={{ href: "/our-offering", label: "View offerings" }}
      />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="space-y-6 text-base leading-relaxed text-slate-700">
          <h2 className="text-2xl font-semibold text-slate-900">Our mission</h2>
          <p>
            We believe every eligible rooftop can contribute to cleaner energy and lower bills. Our team
            focuses on accurate sizing, quality components, and compliant installations so you benefit from
            subsidies and net metering without surprises.
          </p>
          <h2 className="text-2xl font-semibold text-slate-900">What we stand for</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Transparent proposals with realistic generation estimates</li>
            <li>Safety-first execution and structured project milestones</li>
            <li>Guidance through DISCOM and national portal processes</li>
            <li>Responsive after-sales for monitoring and maintenance needs</li>
          </ul>
          <h2 className="text-2xl font-semibold text-slate-900">PM Surya Ghar Yojana</h2>
          <p>
            As an authorised vendor ecosystem partner, we align our workflows with scheme requirements—helping
            you complete documentation, feasibility, and commissioning steps in a coordinated manner.
          </p>
        </div>
      </div>
    </>
  );
}
