import sketchEllipse from "@/assets/images/sketch-ellipse.svg";
import technologies from "@/assets/images/technologies.svg";
import { benefits as benefitsImage } from "@/image-kit/data.json";
import Image from "next/image";
import type { FC } from "react";

export const BenefitsSection: FC = () => (
  <section className="px-4 md:px-8" id="benefits-section">
    <div className="mx-auto flex max-w-296 flex-col gap-10 xl:flex-row xl:items-center xl:gap-20">
      <div className="flex flex-col gap-6 xl:w-132.5 xl:shrink-0">
        <h2 className="text-preset-2-mobile text-neutral-900 md:text-preset-2">
          Not your average book{" "}
          <span className="relative inline-block">
            <span className="relative z-10">club</span>
            <Image
              alt=""
              className="pointer-events-none absolute top-1/2 left-1/2 w-[135%] max-w-none -translate-x-1/2 -translate-y-1/2"
              src={sketchEllipse}
              unoptimized
            />
          </span>
        </h2>
        <p className="text-preset-5 text-neutral-700">
          Connect with a community that speaks your language - from{" "}
          <strong className="text-preset-5-semibold">Python</strong> to{" "}
          <strong className="text-preset-5-semibold">TypeScript</strong> and
          everything in between. Our discussions blend technical depth with
          practical applications.
        </p>
      </div>
      <div className="relative xl:flex-1">
        <Image
          alt={benefitsImage.alt}
          className="w-full rounded-xl object-cover md:rounded-2xl"
          height={benefitsImage.height}
          placeholder={benefitsImage.lqip as `data:image/${string}`}
          sizes="(min-width: 80rem) 35rem, 100vw"
          src={benefitsImage.src}
          width={benefitsImage.width}
        />
        <Image
          alt=""
          className="absolute right-[11.62%] bottom-[7.38%] w-[17.24%] xl:right-auto xl:bottom-[8%] xl:left-[-14%] xl:w-[21.43%]"
          src={technologies}
          unoptimized
        />
      </div>
    </div>
  </section>
);
