import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroCanvasWrapper } from "@/components/three/HeroCanvasWrapper";

export function HeroSection() {
  return <section id="top" className="relative min-h-[calc(100svh-72px)] overflow-hidden bg-[#1e1a17] fibre-texture">
    <div aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,#b4481a_0%,#b4481a_42%,#efe6d8_42%,#efe6d8_100%)]" />
    <div aria-hidden className="absolute -right-20 top-20 h-[620px] w-[620px] rounded-full bg-[#e86b2e]/30 blur-3xl" />
    <div aria-hidden className="pointer-events-none absolute -bottom-8 left-[24%] z-0 font-display text-[24vw] font-bold leading-none tracking-[-.12em] text-[#1e1a17]/10">CARBON</div>
    <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-[1360px] grid-cols-1 items-center gap-6 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-0 lg:px-12 lg:py-16">
      <div className="relative z-10 space-y-8 lg:col-span-6">
        <p className="text-sm font-semibold text-white">COCOCORE INDUSTRIES · CARBON DIVISION</p>
        <div className="space-y-5"><h1 className="max-w-2xl font-display text-5xl font-semibold leading-[.92] tracking-[-.06em] text-white sm:text-7xl lg:text-[6.5rem]">Coconut shell charcoal, in bulk.</h1><p className="max-w-lg text-lg leading-relaxed text-white/85">A dependable industrial supply made for manufacturers, wholesalers and distributors.</p></div>
        <div className="flex flex-wrap gap-4"><Link href="/supply" className="inline-flex h-14 items-center gap-3 bg-[#1e1a17] px-6 font-semibold text-white transition-colors hover:bg-[#342a22]">Sell us shells <ArrowRight className="h-4 w-4" /></Link><Link href="/procure" className="inline-flex h-14 items-center gap-3 border border-white/60 px-6 font-semibold text-white transition-colors hover:bg-white/10">Buy charcoal <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="grid max-w-xl grid-cols-3 gap-6 border-t border-white/30 pt-6 text-white"><div><p className="text-xs text-white/70">Feedstock</p><p className="mt-1 text-sm font-medium">Coconut shell</p></div><div><p className="text-xs text-white/70">Supply</p><p className="mt-1 text-sm font-medium">B2B bulk</p></div><div><p className="text-xs text-white/70">Location</p><p className="mt-1 text-sm font-medium">To be confirmed</p></div></div>
      </div>
      <div className="relative z-10 h-[360px] sm:h-[460px] lg:col-span-6 lg:h-[620px]"><div className="absolute left-[12%] top-[10%] z-0 font-display text-[18vw] font-bold leading-none text-[#1e1a17]/20">B</div><HeroCanvasWrapper /></div>
    </div>
  </section>;
}
