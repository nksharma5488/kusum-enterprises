"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Slide = {
  label: string;
  stat: string;
  statLabel: string;
  imageSrc: string;
  imageAlt: string;
};

const slides: Slide[] = [
  {
    label: "Residential Solar",
    stat: "Up to 90%",
    statLabel: "Estimated monthly bill offset",
    imageSrc: "/screen1.jpg",
    imageAlt: "Residential rooftop solar installation by Kusum Interprises",
  },
  {
    label: "Safe Structures",
    stat: "170 kmph",
    statLabel: "Structure wind resistance benchmark",
    imageSrc: "/screen2.jpg",
    imageAlt: "Safe rooftop solar mounting and structure work",
  },
  {
    label: "Commercial Rooftop",
    stat: "2-4 years",
    statLabel: "Typical rooftop solar payback range",
    imageSrc: "/screen3.jpg",
    imageAlt: "Commercial rooftop solar system by Kusum Interprises",
  },
  {
    label: "Long-Term Value",
    stat: "25 years",
    statLabel: "Typical module performance life",
    imageSrc: "/screen4.jpg",
    imageAlt: "Completed rooftop solar project view",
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
    <section className="relative isolate overflow-hidden border-b border-slate-200 text-white">
      <div className="absolute inset-0">
        {slides.map((slide, bgIndex) => (
          <Image
            key={slide.imageSrc}
            src={slide.imageSrc}
            alt={slide.imageAlt}
            fill
            priority={bgIndex === 0}
            sizes="100vw"
            className={`object-cover transition-opacity duration-1000 ${
              bgIndex === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-teal-900/50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.22),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(251,146,60,0.2),transparent_35%)]" />
      <div className="relative mx-auto flex min-h-[560px] max-w-6xl items-center px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[640px]">
        <div className="w-full max-w-3xl">
          <p className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-100 backdrop-blur sm:text-sm">
            PM Surya Ghar Yojana Authorised Vendor
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
             Kusum Interprises – Smart Solar Solutions
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">

            End-to-end solar services by Kusum Interprises — from installation to subsidy support, helping you save money and switch to clean energy.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-900/30 transition hover:-translate-y-0.5 hover:bg-orange-400 sm:px-8 sm:py-3.5 sm:text-base"
            >
              Get Free Site Visit
            </Link>
            <Link
              href="/solar-solutions"
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:px-8 sm:py-3.5 sm:text-base"
            >
              View Solar Solutions
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-label="Previous slide"
              className="rounded-full border border-white/35 bg-white/10 p-2 transition hover:bg-white/20"
              onClick={() => setIndex((prev) => (prev - 1 + slides.length) % slides.length)}
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="rounded-full border border-white/35 bg-white/10 p-2 transition hover:bg-white/20"
              onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
            >
              <ArrowRight />
            </button>
            <div className="ml-1 flex items-center gap-2">
              {slides.map((slide, dotIndex) => (
                <button
                  key={slide.imageSrc}
                  type="button"
                  aria-label={`Go to slide ${dotIndex + 1}`}
                  onClick={() => setIndex(dotIndex)}
                  className={`h-2.5 rounded-full transition ${
                    dotIndex === index ? "w-8 bg-orange-300" : "w-2.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="mt-8 w-fit rounded-2xl border border-white/20 bg-slate-900/45 px-5 py-4 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-200">{activeSlide.label}</p>
            <p className="mt-2 text-2xl font-bold text-white">{activeSlide.stat}</p>
            <p className="text-sm text-slate-200">{activeSlide.statLabel}</p>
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
