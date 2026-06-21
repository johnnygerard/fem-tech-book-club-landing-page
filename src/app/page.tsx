import { BenefitsSection } from "@/app/sections/benefits";
import { FeaturesSection } from "@/app/sections/features";
import { FooterSection } from "@/app/sections/footer";
import { HeroSection } from "@/app/sections/hero";
import { PricingSection } from "@/app/sections/pricing";
import { ProcessSection } from "@/app/sections/process";
import { TestimonialSection } from "@/app/sections/testimonial";
import type { FC } from "react";

const HomePage: FC = () => (
  <main className="flex flex-col gap-16 md:gap-20 xl:gap-30">
    <HeroSection />
    <FeaturesSection />
    <BenefitsSection />
    <ProcessSection />
    <PricingSection />
    <TestimonialSection />
    <FooterSection />
  </main>
);

export default HomePage;
