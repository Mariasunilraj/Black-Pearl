import { MANUFACTURING_STAGES } from "@/data/blackpearl";
import { PROCESS_STAGE_PHOTOS } from "@/data/photos";

const PHASE_ACCENT: Record<string, string> = {
  Intake: "text-ivory-muted border-hairline",
  Thermal: "text-copper-bright border-hairline-copper",
  Finishing: "text-ivory border-hairline",
  Logistics: "text-copper border-hairline-copper",
};

export function ManufacturingProcessPreview() {
  return (
    <section
      id="process"
      className="border-b border-hairline bg-obsidian-elevated bg-industrial-grid py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] text-copper uppercase">
              Manufacturing Discipline
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-ivory sm:text-4xl">
              Eight-Stage Production Sequence
            </h2>
            <p className="text-base leading-relaxed text-ivory-muted">
              From initial weighing to sealed cooling and bulk dispatch, each
              stage is engineered for clean, consistent industrial charcoal.
            </p>
          </div>
          <div className="border border-hairline bg-obsidian px-4 py-2.5">
            <span className="font-mono text-[11px] tracking-[0.14em] text-ivory-muted uppercase">
              3D Slots: carbonization-furnace.glb · manufacturing-factory.glb
            </span>
          </div>
        </div>

        {/* 8-Stage Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {MANUFACTURING_STAGES.map((stage, index) => (
            <div
              key={stage.step}
              className="group flex flex-col justify-between bg-obsidian transition-colors hover:bg-charcoal"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden border-b border-hairline bg-charcoal">
                  <img
                    src={PROCESS_STAGE_PHOTOS[index]}
                    alt={`${stage.step} — ${stage.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="space-y-4 p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-semibold text-copper transition-colors group-hover:text-copper-bright">
                      {stage.step}
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] uppercase ${
                        PHASE_ACCENT[stage.phase] ?? "text-ash border-hairline"
                      }`}
                    >
                      {stage.phase}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-medium text-ivory">
                    {stage.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-ivory-muted">
                    {stage.description}
                  </p>
                </div>
              </div>

              <div className="mx-6 mb-6 h-px bg-hairline transition-colors group-hover:bg-copper/50 sm:mx-7" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
