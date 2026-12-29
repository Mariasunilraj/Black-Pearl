import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManufacturingProcessPreview } from "@/components/sections/ManufacturingProcessPreview";
import { PRODUCT_SHOWCASE } from "@/data/blackpearl";
import { CATEGORY_PHOTOS } from "@/data/photos";
import { BusinessPlanSections } from "@/components/sections/BusinessPlanSections";

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />

      {/* Product Showcase with Real Photography */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-3">
          {PRODUCT_SHOWCASE.map((p, i) => (
            <article
              key={p.code}
              className="group overflow-hidden border border-hairline bg-obsidian-elevated"
            >
              <div className="relative h-52 w-full overflow-hidden bg-charcoal">
                <img
                  src={CATEGORY_PHOTOS[i]}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h2 className="font-display text-2xl text-ivory">{p.name}</h2>
                <p className="mt-3 text-base leading-relaxed text-ivory-muted">
                  {p.description}
                </p>
                <Link
                  href="/procure"
                  className="mt-6 inline-block font-semibold text-copper"
                >
                  Request quote →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8-Stage Manufacturing Process with Real Stage Photos */}
      <ManufacturingProcessPreview />

      {/* Supplier & Buyer Dual CTAs */}
      <section className="bg-obsidian-elevated py-16">
        <div className="mx-auto grid max-w-[1360px] gap-5 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div className="rounded-lg bg-[#2f5d46] p-8 text-white">
            <h2 className="font-display text-3xl">Have shells to sell?</h2>
            <p className="mt-3 text-base text-white/80">
              Tell us what you collect and where it is located.
            </p>
            <Link
              href="/supply"
              className="mt-8 inline-block rounded-md bg-white px-5 py-3 font-semibold text-[#2f5d46]"
            >
              Sell us shells
            </Link>
          </div>
          <div className="rounded-lg bg-[#b4481a] p-8 text-white">
            <h2 className="font-display text-3xl">Need charcoal in bulk?</h2>
            <p className="mt-3 text-base text-white/80">
              Share your product, quantity and destination.
            </p>
            <Link
              href="/procure"
              className="mt-8 inline-block rounded-md bg-[#1e1a17] px-5 py-3 font-semibold text-white"
            >
              Buy charcoal
            </Link>
          </div>
        </div>
      </section>

      <BusinessPlanSections />
    </PageShell>
  );
}
