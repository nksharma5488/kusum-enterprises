import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach Kusum Interprises for rooftop solar enquiries and site visits.",
};

type ContactPageProps = {
  searchParams: Promise<{ status?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const status = params.status;

  return (
    <>
      <PageHero
        eyebrow="We’re here to help"
        title="Contact Kusum Interprises"
        description="Share your address, average monthly bill, and roof access details. Our team will call you back with next steps and a free site assessment slot."
        primaryCta={{ href: "tel:+918802037032", label: "Call us (placeholder)" }}
        secondaryCta={{ href: "mailto:hello@kusumenterprises.example", label: "Email us" }}
      />
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Office</h2>
            <p className="mt-4 text-slate-600">
              <a
                href="https://www.google.com/maps/dir//Gurukul+Library+%26+Academy,+Mola+Ghar,+Puliya,+Vikas+Nagar,+Chandausi,+Uttar+Pradesh+244412/@28.4609268,78.7655613,17.73z/data=!4m8!4m7!1m0!1m5!1m1!1s0x390adbcf72f02a87:0xd95b7e3ba14f6c61!2m2!1d78.7689442!2d28.4598512?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-teal-700 underline underline-offset-4 transition hover:text-teal-900"
              >
                Maulagarh Ki Puliya, Shiv Mandir Road, Gurukul Library Chandausi, District-Sambhal, Uttar
                Pradesh 244412, India
              </a>
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="font-medium text-slate-900">Phone</dt>
                <dd className="mt-1 text-slate-600">+91 9999999999</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-900">Email</dt>
                <dd className="mt-1 text-slate-600">hello@kusumenterprises.example</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-900">Hours</dt>
                <dd className="mt-1 text-slate-600">Mon–Sat, 9:00–18:00 IST</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <h2 className="text-xl font-semibold text-slate-900">Quick enquiry</h2>
            <p className="mt-2 text-sm text-slate-600">Submit your details and our team will email you back soon.</p>
            {status === "success" && (
              <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                Thank you! Your enquiry has been sent successfully.
              </p>
            )}
            {(status === "error" || status === "config-error") && (
              <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                Unable to send enquiry right now. Please try again in a moment.
              </p>
            )}
            {status === "smtp-error" && (
              <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
                Email login failed. Please verify SMTP username/password (for Gmail, use an App Password).
              </p>
            )}
            <form className="mt-6 space-y-4" action="/api/contact" method="post">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  placeholder="10-digit mobile"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  placeholder="Monthly bill, city, roof type…"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-orange-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
              >
                Submit enquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
