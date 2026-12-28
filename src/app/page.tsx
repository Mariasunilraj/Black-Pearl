import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TransformationIntro } from "@/components/sections/TransformationIntro";
import { CollectionNetworkPreview } from "@/components/sections/CollectionNetworkPreview";
import { ManufacturingProcessPreview } from "@/components/sections/ManufacturingProcessPreview";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { DualCtaSection } from "@/components/sections/DualCtaSection";
import { ProductSpecs } from "@/components/sections/ProductSpecs";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-ivory">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TransformationIntro />
        <CollectionNetworkPreview />
        <ManufacturingProcessPreview />
        <ProductShowcase />
        <ProductSpecs />
        <DualCtaSection />
      </main>
      <Footer />
    </div>
  );
}
