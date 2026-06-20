import { Check } from "@/components/svg/icons/check";
import Image from "next/image";
import type { FC } from "react";

const FEATURES = [
  "Monthly curated tech reads selected by industry experts",
  "Virtual and in-person meetups for deep-dive discussions",
  "Early access to new tech book releases",
  "Author Q&A sessions with tech thought leaders",
];

export const FeaturesSection: FC = () => (
  <section className="px-4 md:px-8" id="features-section">
    <div className="mx-auto flex max-w-296 flex-col gap-10 xl:flex-row xl:items-center xl:gap-20">
      <div className="flex flex-col gap-6 md:gap-8.5 xl:flex-1">
        <h2 className="text-preset-2-mobile text-neutral-900 md:text-preset-2">
          Read together, grow together
        </h2>
        <ul className="flex flex-col gap-4 md:gap-6 xl:w-107.75">
          {FEATURES.map((feature) => (
            <li className="flex items-center gap-3.5" key={feature}>
              <span className="flex size-7 shrink-0 items-center justify-center rounded border-2 border-neutral-700 text-neutral-700">
                <Check />
              </span>
              <p className="text-preset-5 text-neutral-700">{feature}</p>
            </li>
          ))}
        </ul>
      </div>
      <Image
        alt="A diverse group of people sitting around a coffee table, smiling and reading books together during a community meetup."
        className="w-full rounded-md object-cover md:rounded-xl xl:order-first xl:w-140 xl:shrink-0"
        height={1560}
        sizes="(min-width: 80rem) 35rem, 100vw"
        src="/fem-tech-book-club-landing-page/tech-book-club-reading-group.png"
        width={1680}
      />
    </div>
  </section>
);
