import { Check } from "@/components/svg/icons/check";
import { features as t } from "@/content/home.json";
import { features as featuresImage } from "@/image-kit/data.json";
import Image from "next/image";
import type { FC } from "react";

export const FeaturesSection: FC = () => (
  <section className="px-4 md:px-8" id="features-section">
    <div className="mx-auto flex max-w-296 flex-col gap-10 xl:flex-row xl:items-center xl:gap-20">
      <div className="flex flex-col gap-6 md:gap-8.5 xl:flex-1">
        <h2 className="text-preset-2-mobile text-neutral-900 md:text-preset-2">
          {t.title}
        </h2>
        <ul className="flex flex-col gap-4 md:gap-6 xl:w-107.75">
          {t.items.map((feature) => (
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
        alt={featuresImage.alt}
        className="w-full rounded-md object-cover md:rounded-xl xl:order-first xl:w-140 xl:shrink-0"
        height={featuresImage.height}
        placeholder={featuresImage.lqip as `data:image/${string}`}
        sizes="(min-width: 80rem) 35rem, 100vw"
        src={featuresImage.src}
        width={featuresImage.width}
      />
    </div>
  </section>
);
