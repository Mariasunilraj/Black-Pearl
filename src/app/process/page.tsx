import { PageShell } from "@/components/layout/PageShell";
import { ProcessStageViewer } from "@/components/three/ProcessStageViewer";

export default function ProcessPage() {
  return <PageShell><section className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 lg:px-12"><h1 className="font-display text-5xl text-ivory sm:text-7xl">From shell to shipment.</h1><div className="mt-12"><ProcessStageViewer /></div></section></PageShell>;
}
