import Link from "next/link";
import Image from "next/image";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
  {
    title: "Offerings",
    links: [
      { href: "/our-offering", label: "Our Offering" },
      { href: "/home-solar", label: "Home Solar" },
      { href: "/commercial-solar", label: "Commercial Solar" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { href: "/solar-solutions", label: "Solar Solutions" },
      { href: "/on-grid", label: "On-Grid" },
      { href: "/off-grid", label: "Off-Grid" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 text-white">
              <Image src="/logo.jpg" alt="Kusum Interprises logo" width={320} height={213} className="h-16 w-auto" />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Authorised solar vendor under PM Surya Ghar Yojana. End-to-end rooftop solar design,
              installation, and support for homes and businesses.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm hover:text-teal-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kusum Interprises. All rights reserved.</p>
          <p className="text-slate-500">PM Surya Ghar · Rooftop solar for every home</p>
        </div>
      </div>
    </footer>
  );
}
