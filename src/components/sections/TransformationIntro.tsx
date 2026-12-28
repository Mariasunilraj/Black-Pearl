import { Flame, Layers, Recycle } from "lucide-react";

const PILLARS = [
  {
    icon: Recycle,
    code: "01",
    title: "Agricultural Waste Diversion",
    description:
      "Discarded coconut shells from mills, copra units, and regional collection yards are recovered before becoming unmanaged biomass waste.",
  },
  {
    icon: Flame,
    code: "02",
    title: "Controlled Thermal Conversion",
    description:
      "Oxygen-restricted carbonization and sealed cooling preserve the natural structural density of mature coconut shells.",
  },
  {
    icon: Layers,
    code: "03",
    title: "Industrial-Grade Output",
    description:
      "Screened, graded, and packaged charcoal engineered as dependable carbon feedstock for manufacturers, wholesalers, and distributors.",
  },
] as const;

export function TransformationIntro() {
  return (
    <section
      id="transformation"
      className="border-b border-hairline bg-obsidian-elevated py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Statement */}
          <div className="space-y-6 lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.22em] text-copper uppercase">
              Material Transformation
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-ivory sm:text-4xl lg:leading-[1.12]">
              From discarded shell biomass to high-density industrial carbon.
            </h2>
            <p className="text-base leading-relaxed text-ivory-muted">
              Across coconut-producing regions, millions of shells are left as
              by-products of oil extraction, copra drying, and local trade.
              BLACKPEARL CARBON bridges raw agricultural recovery with
              disciplined thermal manufacturing.
            </p>
            <div className="border-l-2 border-copper pl-4">
              <p className="text-sm leading-relaxed text-ivory">
                Every batch follows a traceable path from initial shell
                weighing to sealed cooling and final industrial dispatch.
              </p>
            </div>
          </div>

          {/* Right Three Pillars */}
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline lg:col-span-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.code}
                  className="flex flex-col gap-4 bg-charcoal p-7 transition-colors hover:bg-charcoal-soft sm:flex-row sm:items-start sm:gap-6 sm:p-8"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-hairline-copper bg-obsidian">
                    <Icon className="h-5 w-5 text-copper" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-copper">
                        {pillar.code}
                      </span>
                      <h3 className="font-display text-lg font-medium text-ivory">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-ivory-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
