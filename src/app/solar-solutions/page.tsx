import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Solar Solutions",
  description: "On-grid and off-grid solar solutions from Kusum Enterprises.",
};

export default function SolarSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Architectures"
        title="Solar solutions tailored to your grid—and your backup needs"
        description="Grid-connected systems maximise savings through net metering. Off-grid systems pair solar with storage for locations where the grid is unreliable or unavailable. We help you pick the right topology."
      />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/on-grid"
            className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-teal-200 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-slate-900">On-Grid Solar</h2>
            <p className="mt-3 text-slate-600">
              Export excess energy, import when solar is low, and use a bidirectional meter under
              applicable net metering policy.
            </p>
            <span className="mt-6 inline-block text-sm font-semibold text-teal-700 group-hover:underline">
              Read more
            </span>
          </Link>
          <Link
            href="/off-grid"
            className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-teal-200 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-slate-900">Off-Grid Solar</h2>
            <p className="mt-3 text-slate-600">
              Battery-backed power for standalone needs—size carefully for worst-month energy and days of
              autonomy.
            </p>
            <span className="mt-6 inline-block text-sm font-semibold text-teal-700 group-hover:underline">
              Read more
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}
