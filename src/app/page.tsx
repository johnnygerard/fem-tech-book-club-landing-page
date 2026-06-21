import { BenefitsSection } from "@/app/sections/benefits";
import { FeaturesSection } from "@/app/sections/features";
import { HeroSection } from "@/app/sections/hero";
import type { FC } from "react";

const HomePage: FC = () => (
  <main className="flex flex-col gap-16 md:gap-20 xl:gap-30">
    <HeroSection />
    <FeaturesSection />
    <BenefitsSection />
  </main>
);

export default HomePage;
