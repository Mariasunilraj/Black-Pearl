import { MapPin, Truck } from "lucide-react";
import { COLLECTION_SOURCES, PROCUREMENT_MODELS } from "@/data/blackpearl";

export function CollectionNetworkPreview() {
  return (
    <section
      id="collection"
      className="border-b border-hairline bg-obsidian py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] text-copper uppercase">
              Raw Shell Sourcing
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-ivory sm:text-4xl">
              Five-Channel Collection Network
            </h2>
            <p className="text-base leading-relaxed text-ivory-muted">
              We recover coconut shells directly from regional waste streams and
              processing facilities under flexible commercial terms.
            </p>
          </div>
          <div className="flex items-center gap-3 border border-hairline bg-charcoal px-4 py-2.5">
            <Truck className="h-4 w-4 text-copper" strokeWidth={1.5} />
            <span className="font-mono text-[11px] tracking-[0.14em] text-ivory-muted uppercase">
              3D Slots: collection-yard.glb · transportation.glb
            </span>
          </div>
        </div>

        {/* 5 Collection Sources Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
          {COLLECTION_SOURCES.map((source) => (
            <article
              key={source.code}
              className="flex flex-col justify-between bg-obsidian-elevated p-7 transition-colors hover:bg-charcoal"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.16em] text-copper">
                    {source.code}
                  </span>
                  <MapPin className="h-4 w-4 text-ash" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-ash uppercase">
                    {source.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-ivory">
                    {source.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-ivory-muted">
                  {source.description}
                </p>
              </div>

              <div className="mt-6 border-t border-hairline pt-4">
                <span className="font-mono text-[11px] tracking-[0.12em] text-copper-bright uppercase">
                  {source.procurementNote}
                </span>
              </div>
            </article>
          ))}

          {/* 6th Grid Cell: Procurement Flexibility Summary */}
          <article className="flex flex-col justify-between bg-charcoal p-7">
            <div className="space-y-4">
              <span className="font-mono text-xs tracking-[0.16em] text-copper uppercase">
                Procurement Terms
              </span>
              <h3 className="font-display text-xl font-medium text-ivory">
                Free, Paid, or Negotiated
              </h3>
              <p className="text-sm leading-relaxed text-ivory-muted">
                Every collection arrangement is structured around shell quality,
                volume, moisture condition, and transport logistics.
              </p>
            </div>
            <div className="mt-6 space-y-3 border-t border-hairline pt-4">
              {PROCUREMENT_MODELS.map((model) => (
                <div key={model.term} className="space-y-0.5">
                  <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-ivory uppercase">
                    {model.term}
                  </p>
                  <p className="text-xs text-ash">{model.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
