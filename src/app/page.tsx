import Link from "next/link";
import { HomeCarousel } from "@/components/home-carousel";

const solutions = [
  {
    title: "Home Solar",
    desc: "Rooftop systems sized for your consumption, subsidy support, and hassle-free commissioning.",
    href: "/home-solar",
    icon: HomeIcon,
  },
  {
    title: "Commercial Solar",
    desc: "Reliable power for offices, factories, and institutions with optimised LCOE and net metering.",
    href: "/commercial-solar",
    icon: BuildingIcon,
  },
  {
    title: "On-Grid & Off-Grid",
    desc: "Grid-tied savings or battery-backed independence—pick the architecture that fits your site.",
    href: "/solar-solutions",
    icon: GridIcon,
  },
];

const steps = [
  "Free site assessment and shadow analysis",
  "PM Surya Ghar documentation and subsidy guidance",
  "Quality modules, inverters, and safe installation",
  "Net metering support and after-sales care",
];

export default function HomePage() {
  return (
    <>
      <HomeCarousel />

      <section className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-6 px-4 text-center sm:px-6">
          <p className="text-sm font-semibold text-slate-500">Trusted for quality installations</p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-700">
            <span className="font-medium">PM Surya Ghar aligned</span>
            <span className="hidden h-4 w-px bg-slate-300 sm:block" aria-hidden />
            <span className="font-medium">DISCOM coordination</span>
            <span className="hidden h-4 w-px bg-slate-300 sm:block" aria-hidden />
            <span className="font-medium">Transparent proposals</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Our solar solutions</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            From independent homes to commercial rooftops—solutions tailored to your roof, load, and goals.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {solutions.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-200 hover:shadow-md"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100 transition group-hover:bg-teal-100">
                <s.icon />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 flex-1 text-slate-600">{s.desc}</p>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-teal-700">
                Learn more
                <ArrowRight className="ml-1 h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:flex lg:items-center lg:gap-16">
          <div className="flex-1">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Why homeowners choose Kusum</h2>
            <p className="mt-4 text-lg text-slate-600">
              We focus on safe structures, honest generation estimates, and a smooth subsidy journey—so you
              can go solar with confidence.
            </p>
            <ul className="mt-8 space-y-4">
              {steps.map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-slate-700">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 flex-1 lg:mt-0">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Har Ghar Solar</p>
              <p className="mt-3 text-2xl font-bold text-slate-900">Join India&apos;s rooftop solar momentum</p>
              <p className="mt-3 text-slate-600">
                National rooftop solar targets mean faster approvals and subsidies for eligible consumers—we
                help you navigate the paperwork.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex font-semibold text-teal-700 hover:text-teal-900"
              >
                Read our story →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 to-slate-900 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready for your free assessment?</h2>
          <p className="mx-auto mt-4 max-w-xl text-teal-100">
            Share your electricity bill and roof details—we&apos;ll recommend a right-sized system and next
            steps under PM Surya Ghar.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-orange-500 px-8 py-3.5 text-base font-semibold shadow-lg transition hover:bg-orange-400"
          >
            Contact us today
          </Link>
        </div>
      </section>
    </>
  );
}

function ArrowRight(props: { className?: string }) {
  return (
    <svg className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

function CheckIcon(props: { className?: string }) {
  return (
    <svg className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
      />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
      />
    </svg>
  );
}
