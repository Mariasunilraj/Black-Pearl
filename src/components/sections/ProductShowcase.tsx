import { Box, PackageCheck } from "lucide-react";
import { BUYER_SEGMENTS, PRODUCT_SHOWCASE } from "@/data/blackpearl";
import { SCENE_MODEL_LIST } from "@/lib/models";

export function ProductShowcase() {
  return (
    <section
      id="products"
      className="border-b border-hairline bg-obsidian py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] text-copper uppercase">
              Product Showcase
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-ivory sm:text-4xl">
              Coconut Shell Charcoal Formats
            </h2>
            <p className="text-base leading-relaxed text-ivory-muted">
              Clean, screened, and sealed-cooled coconut shell charcoal prepared
              for industrial processing and commercial wholesale distribution.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {BUYER_SEGMENTS.map((segment) => (
              <span
                key={segment}
                className="border border-hairline bg-charcoal px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-ivory-muted uppercase"
              >
                {segment}
              </span>
            ))}
          </div>
        </div>

        {/* 3 Product Grade Columns */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-hairline bg-hairline lg:grid-cols-3">
          {PRODUCT_SHOWCASE.map((product) => (
            <article
              key={product.code}
              className="flex flex-col justify-between bg-obsidian-elevated p-8 transition-colors hover:bg-charcoal"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <span className="font-mono text-xs tracking-[0.18em] text-copper uppercase">
                    {product.code}
                  </span>
                  <PackageCheck className="h-4 w-4 text-copper" strokeWidth={1.5} />
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-ash uppercase">
                    {product.form}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-ivory">
                    {product.name}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-ivory-muted">
                  {product.description}
                </p>
              </div>

              <div className="mt-8 space-y-3 border-t border-hairline pt-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-ash uppercase">
                    Primary Buyers
                  </p>
                  <p className="mt-1 text-xs font-medium text-ivory">
                    {product.targetBuyers}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-ash uppercase">
                    Handling & Preparation
                  </p>
                  <p className="mt-1 text-xs text-ivory-muted">
                    {product.handlingSpec}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Phase 2 Blender 3D Asset Pipeline Strip */}
        <div className="mt-12 border border-hairline bg-charcoal/50 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Box className="h-4 w-4 text-copper" strokeWidth={1.5} />
              <h3 className="font-mono text-xs tracking-[0.18em] text-ivory uppercase">
                Prepared 3D Scene Architecture (Phase 2 Blender GLB Slots)
              </h3>
            </div>
            <span className="font-mono text-[10px] tracking-[0.16em] text-ash uppercase">
              Target: Draco GLB · Integrated GPU Optimized
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SCENE_MODEL_LIST.map((model) => (
              <div
                key={model.id}
                className="flex flex-col justify-between border border-hairline bg-obsidian/70 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-copper uppercase">
                    {model.stageLabel}
                  </span>
                  <span className="font-mono text-[10px] text-ash">
                    {model.recommendedPolyBudget}
                  </span>
                </div>
                <p className="mt-2 font-display text-sm font-medium text-ivory">
                  {model.title}
                </p>
                <p className="mt-1 font-mono text-[11px] text-ash">
                  {model.glbPath}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
