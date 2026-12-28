import Link from "next/link";
import { BRAND } from "@/data/blackpearl";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-obsidian-elevated">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center border border-hairline-copper bg-charcoal"
              >
                <span className="h-2.5 w-2.5 rotate-45 bg-copper" />
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-[0.18em] text-ivory uppercase">
                  {BRAND.name}
                </p>
                <p className="font-mono text-[10px] tracking-[0.22em] text-ash uppercase">
                  Under {BRAND.parentCompany}
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-ivory-muted">
              {BRAND.tagline}
            </p>
            <p className="max-w-md text-xs leading-relaxed text-ash">
              {BRAND.summary}
            </p>
          </div>

          {/* Operations Links */}
          <div className="space-y-4 lg:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.2em] text-copper uppercase">
              Operations
            </p>
            <ul className="space-y-2.5 text-sm text-ivory-muted">
              <li>
                <Link href="#transformation" className="transition-colors hover:text-ivory">
                  Shell-to-Carbon Transformation
                </Link>
              </li>
              <li>
                <Link href="#collection" className="transition-colors hover:text-ivory">
                  Collection Network
                </Link>
              </li>
              <li>
                <Link href="#process" className="transition-colors hover:text-ivory">
                  8-Stage Manufacturing
                </Link>
              </li>
              <li>
                <Link href="#products" className="transition-colors hover:text-ivory">
                  Charcoal Showcase
                </Link>
              </li>
            </ul>
          </div>

          {/* Commercial Channels */}
          <div className="space-y-4 lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-copper uppercase">
              Commercial Channels
            </p>
            <div className="space-y-4 text-sm text-ivory-muted">
              <div className="border-l border-hairline-copper pl-4">
                <p className="font-medium text-ivory">Raw Shell Suppliers</p>
                <p className="mt-1 text-xs text-ash">
                  Scrap shops, oil mills, copra units, collection areas, and local suppliers.
                </p>
              </div>
              <div className="border-l border-hairline pl-4">
                <p className="font-medium text-ivory">Industrial & Wholesale Buyers</p>
                <p className="mt-1 text-xs text-ash">
                  Industrial manufacturers, charcoal wholesalers, and distributors.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] tracking-[0.14em] text-ash uppercase">
            © 2026 {BRAND.name} — {BRAND.parentCompany}
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-ash uppercase">
            Phase 1 Foundation · Blender 3D Pipeline Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
