import type { Metadata } from "next";
import Header from "@/app/components/sections/Header";
import Footer from "@/app/components/sections/Footer";
import CTABanner from "@/app/components/sections/CTABanner";
import { services, caseStudies, pricingTiers, CALENDLY_URL } from "@/lib/data";

const url = "https://www.webperdictors.com/web-development-sialkot";
const title = "Web Development Company in Sialkot";
const description =
  "Looking for a software house in Sialkot? Webperdictors builds web apps, SaaS MVPs, Bubble apps and AI integrations. See services, pricing and past work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName: "Webperdictors",
    title: `${title} | Webperdictors`,
    description,
    images: ["/og-image.png"],
  },
};

const h2 = "mt-16 text-2xl font-bold tracking-tight text-white sm:text-3xl";
const text = "mt-4 leading-relaxed text-white/70";

export default function SialkotPage() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-4xl px-6 pt-36 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Web Development Company in Sialkot
          </h1>
          <p className={text}>
            Webperdictors is a digital product studio based in Sialkot, Punjab.
            We build web applications, SaaS MVPs, Bubble no-code apps and AI
            integrations for businesses and founders in Sialkot, elsewhere in
            Pakistan and abroad.
          </p>
          <p className={text}>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="text-glow-cyan hover:underline">
              Book a 30-minute call
            </a>{" "}
            or email{" "}
            <a href="mailto:webperdictors@gmail.com" className="text-glow-cyan hover:underline">
              webperdictors@gmail.com
            </a>
            .
          </p>

          <h2 className={h2}>What we build</h2>
          {services.map((s) => (
            <div key={s.id} className="mt-8">
              <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{s.description}</p>
            </div>
          ))}

          <h2 className={h2}>Recent work</h2>
          {caseStudies.map((c) => (
            <div key={c.id} className="mt-8">
              <h3 className="text-lg font-semibold text-white">
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {c.name}
                </a>
              </h3>
              <p className="mt-2 leading-relaxed text-white/70">{c.tagline}</p>
            </div>
          ))}

          <h2 className={h2}>Pricing</h2>
          <ul className="mt-4 space-y-2 text-white/70">
            {pricingTiers.map((t) => (
              <li key={t.id}>
                {t.name}: {t.oneTimePrice} per project, or {t.retainerPrice} on retainer
              </li>
            ))}
          </ul>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
