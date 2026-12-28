import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroCanvasWrapper } from "@/components/three/HeroCanvasWrapper";

export function HeroSection() {
  return <section id="top" className="relative overflow-hidden bg-obsidian fibre-texture">
    <div aria-hidden className="ember-glow pointer-events-none absolute right-[8%] top-16 h-[520px] w-[520px]" />
    <div className="relative mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-24">
      <div className="relative z-10 space-y-8 lg:col-span-6">
        <p className="text-sm font-medium text-palm">COCOCORE INDUSTRIES · CARBON DIVISION</p>
        <div className="space-y-5"><h1 className="max-w-xl font-display text-5xl font-semibold leading-[1.02] tracking-[-.04em] text-ivory sm:text-6xl lg:text-7xl">Coconut shell charcoal, in bulk.</h1><p className="max-w-lg text-lg leading-relaxed text-ivory-muted">A dependable industrial supply of coconut shell charcoal, made for manufacturers, wholesalers and distributors.</p></div>
        <div className="flex flex-wrap gap-4"><Link href="/supply" className="inline-flex h-14 items-center gap-3 bg-copper px-6 font-semibold text-white transition-colors hover:bg-copper-bright">Sell us shells <ArrowRight className="h-4 w-4" /></Link><Link href="/procure" className="inline-flex h-14 items-center gap-3 border border-hairline px-6 font-semibold text-ivory transition-colors hover:border-copper">Buy charcoal <ArrowRight className="h-4 w-4 text-copper" /></Link></div>
        <div className="grid max-w-xl grid-cols-3 gap-6 border-t border-hairline pt-6"><div><p className="text-xs text-ash">Feedstock</p><p className="mt-1 text-sm font-medium">Coconut shell</p></div><div><p className="text-xs text-ash">Supply</p><p className="mt-1 text-sm font-medium">B2B bulk</p></div><div><p className="text-xs text-ash">Location</p><p className="mt-1 text-sm font-medium">To be confirmed</p></div></div>
      </div>
      <div className="relative h-[360px] sm:h-[460px] lg:col-span-6 lg:h-[540px]"><HeroCanvasWrapper /></div>
    </div>
  </section>;
}
