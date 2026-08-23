import { Hero } from "@/components/home/Hero";
import { SpecialtiesPreview } from "@/components/home/SpecialtiesPreview";
import { ExamsPreview } from "@/components/home/ExamsPreview";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ProfessionalsPreview } from "@/components/home/ProfessionalsPreview";
import { StructurePreview } from "@/components/home/StructurePreview";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SpecialtiesPreview />
      <ExamsPreview />
      <AboutPreview />
      <ProfessionalsPreview />
      <StructurePreview />
      <FinalCta />
    </>
  );
}
