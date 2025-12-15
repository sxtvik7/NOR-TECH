import { Hero } from "@/components/home/Hero";
import { SolutionCards } from "@/components/home/SolutionCards";
import { WhyNortech } from "@/components/home/WhyNortech";
import { CTASection } from "@/components/home/CTASection";
import Seo from "@/seo/Seo";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <SolutionCards />
        <WhyNortech />
        <CTASection />
      </main>
    </>
  );
}
