"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Slide = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
  stat: string;
  statLabel: string;
  cardLabel: string;
  cardValue: string;
};

const slides: Slide[] = [
  {
    eyebrow: "PM Surya Ghar Yojana · Authorised vendor",
    title: "Still paying full price for electricity?",
    description:
      "Switch to rooftop solar with Kusum Enterprises. We handle survey, design, installation, and subsidy guidance end-to-end.",
    primaryCta: { href: "/contact", label: "Schedule a free site visit" },
    secondaryCta: { href: "/home-solar", label: "Explore home solar" },
    stat: "Up to 90%",
    statLabel: "Estimated monthly bill offset",
    cardLabel: "System type",
    cardValue: "On-grid rooftop",
  },
  {
    eyebrow: "Cyclone-ready structures · Safe installation",
    title: "Your roof, your solar, our responsibility",
    description:
      "Engineered mounting structures, clean electrical routing, and quality components designed for long-term rooftop performance.",
    primaryCta: { href: "/our-offering", label: "View our offering" },
    secondaryCta: { href: "/contact", label: "Get a custom quote" },
    stat: "170 kmph",
    statLabel: "Structure wind resistance benchmark",
    cardLabel: "Protection",
    cardValue: "Leakage-safe anchoring",
  },
  {
    eyebrow: "Affordable plans · Transparent proposals",
    title: "Rooftop solar made simple for every budget",
    description:
      "Compare system sizes, savings estimate, subsidy eligibility, and installation timeline in one practical proposal.",
    primaryCta: { href: "/solar-solutions", label: "Compare solutions" },
    secondaryCta: { href: "/contact", label: "Talk to an expert" },
    stat: "2-4 years",
    statLabel: "Typical rooftop solar payback range",
    cardLabel: "Support",
    cardValue: "Net-metering assistance",
  },
];

export function HomeCarousel() {
  const [index, setIndex] = useState(0);
  const activeSlide = useMemo(() => slides[index], [index]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-teal-100/80 bg-gradient-to-br from-teal-600 via-teal-700 to-slate-900 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.06\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-90" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:flex lg:items-center lg:gap-12 lg:py-24">
        <div className="flex-1">
          <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur">
            {activeSlide.eyebrow}
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{activeSlide.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-teal-100">{activeSlide.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={activeSlide.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-orange-400"
            >
              {activeSlide.primaryCta.label}
            </Link>
            <Link
              href={activeSlide.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-base font-semibold backdrop-blur transition hover:bg-white/20"
            >
              {activeSlide.secondaryCta.label}
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous slide"
              className="rounded-full border border-white/30 bg-white/10 p-2 transition hover:bg-white/20"
              onClick={() => setIndex((prev) => (prev - 1 + slides.length) % slides.length)}
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="rounded-full border border-white/30 bg-white/10 p-2 transition hover:bg-white/20"
              onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
            >
              <ArrowRight />
            </button>
            <div className="ml-2 flex items-center gap-2">
              {slides.map((slide, dotIndex) => (
                <button
                  key={slide.title}
                  type="button"
                  aria-label={`Go to slide ${dotIndex + 1}`}
                  onClick={() => setIndex(dotIndex)}
                  className={`h-2.5 rounded-full transition ${
                    dotIndex === index ? "w-8 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 hidden flex-1 lg:mt-0 lg:block">
          <div className="relative mx-auto aspect-square max-w-md rounded-3xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-8 shadow-2xl backdrop-blur">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-orange-400/30 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-teal-300/20 blur-2xl" />
            <div className="relative flex h-full flex-col justify-between rounded-2xl bg-slate-900/60 p-6 ring-1 ring-white/10">
              <div>
                <p className="text-sm text-teal-200">{activeSlide.statLabel}</p>
                <p className="mt-2 text-4xl font-bold tabular-nums">{activeSlide.stat}</p>
                <p className="mt-1 text-sm text-slate-400">Varies by load, roof, and policy</p>
              </div>
              <div className="space-y-3 rounded-xl bg-white/5 p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">{activeSlide.cardLabel}</span>
                  <span className="font-medium">{activeSlide.cardValue}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Consultation</span>
                  <span className="font-medium text-teal-300">Free</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowRight() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );
}
