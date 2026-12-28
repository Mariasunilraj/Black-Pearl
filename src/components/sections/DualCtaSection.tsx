import Link from "next/link";
import { ArrowUpRight, Factory, Handshake } from "lucide-react";

export function DualCtaSection() {
  return (
    <section
      id="partnerships"
      className="bg-obsidian-elevated py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="font-mono text-xs tracking-[0.22em] text-copper uppercase">
            Commercial Partnerships
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-ivory sm:text-4xl">
            Supply Raw Shells or Procure Finished Charcoal
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Separate Supplier CTA Section */}
          <div
            id="suppliers"
            className="flex flex-col justify-between border border-hairline-copper bg-charcoal p-8 sm:p-10"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.2em] text-copper-bright uppercase">
                  For Raw Shell Suppliers
                </span>
                <Handshake className="h-5 w-5 text-copper" strokeWidth={1.5} />
              </div>

              <h3 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
                Turn Shell Waste Into Reliable Off-Take
              </h3>

              <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">
                Partner with BLACKPEARL CARBON if you operate a scrap shop,
                coconut oil mill, copra processing unit, coconut waste
                collection area, or local shell supply network.
              </p>

              <ul className="space-y-2 border-t border-hairline pt-5 text-xs text-ivory-muted sm:text-sm">
                <li className="flex items-center gap-2.5">
                  <span className="h-1 w-1 bg-copper" />
                  <span>Free, paid, or negotiated procurement arrangements</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1 w-1 bg-copper" />
                  <span>Scheduled bulk pickup or direct facility delivery</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1 w-1 bg-copper" />
                  <span>Transparent intake weighing and batch logging</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <Link
                href="#top"
                className="group inline-flex w-full items-center justify-between border border-copper bg-obsidian px-6 py-4 font-mono text-xs font-medium tracking-[0.16em] text-copper-bright uppercase transition-colors hover:bg-copper hover:text-obsidian sm:w-auto sm:gap-6"
              >
                <span>Register Shell Supply</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-ash uppercase">
                Dedicated supplier intake portal — Phase 2
              </p>
            </div>
          </div>

          {/* Separate Buyer CTA Section */}
          <div
            id="buyers"
            className="flex flex-col justify-between border border-hairline bg-obsidian p-8 sm:p-10"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.2em] text-ivory-muted uppercase">
                  For Industrial & Wholesale Buyers
                </span>
                <Factory className="h-5 w-5 text-ivory" strokeWidth={1.5} />
              </div>

              <h3 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
                Consistent Coconut Shell Charcoal Supply
              </h3>

              <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">
                Built for industrial manufacturers, charcoal wholesalers, and
                distributors requiring disciplined screening, sealed cooling, and
                reliable bulk packaging.
              </p>

              <ul className="space-y-2 border-t border-hairline pt-5 text-xs text-ivory-muted sm:text-sm">
                <li className="flex items-center gap-2.5">
                  <span className="h-1 w-1 bg-ivory" />
                  <span>Whole, broken, and screened granular charcoal</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1 w-1 bg-ivory" />
                  <span>Bagged and bulk dispatch from warehouse staging</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1 w-1 bg-ivory" />
                  <span>Direct B2B supply under COCOCORE INDUSTRIES</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <Link
                href="#top"
                className="group inline-flex w-full items-center justify-between bg-copper px-6 py-4 font-mono text-xs font-medium tracking-[0.16em] text-obsidian uppercase transition-colors hover:bg-copper-bright sm:w-auto sm:gap-6"
              >
                <span>Request B2B Supply</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-ash uppercase">
                Dedicated buyer & quote portal — Phase 2
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
