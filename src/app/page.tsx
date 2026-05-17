import { Hero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { SubjectsPreview } from "@/components/home/subjects-preview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SubjectsPreview />
      <Features />
    </>
  );
}
