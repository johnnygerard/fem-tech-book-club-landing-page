import sketchArrow from "@/assets/images/sketch-arrow.svg";
import { Glow } from "@/components/glow";
import { Grid } from "@/components/svg/grid";
import { process as t } from "@/content/home.json";
import Image from "next/image";
import type { FC } from "react";

export const ProcessSection: FC = () => (
  <section className="px-4 md:px-8" id="process-section">
    <div className="relative isolate mx-auto flex max-w-292.5 flex-col gap-8 overflow-hidden rounded-xl bg-neutral-100 px-4 py-16 md:gap-12 md:px-8 md:py-20 xl:gap-16 xl:px-15">
      <Glow className="top-99.75 left-38 -z-20 md:top-101.25 md:left-74.75 xl:top-40 xl:left-[calc(50%+13.25rem)]" />
      <Grid aria-hidden className="absolute inset-0 -z-10" />
      <h2 className="text-preset-2-mobile text-neutral-900 md:text-preset-2 xl:mx-auto xl:w-lg xl:text-center">
        {t.title}
      </h2>
      <ol className="flex flex-col gap-8 md:gap-10 xl:flex-row xl:gap-12">
        {t.steps.map((step, index) => (
          <li
            className="relative flex flex-col gap-5 md:gap-6 xl:flex-1"
            key={step}
          >
            <span
              aria-hidden
              className="flex size-8 items-center justify-center rounded border-2 border-neutral-900 text-preset-6-mobile text-neutral-900 md:size-10 md:text-preset-6"
            >
              {index + 1}
            </span>
            {index < t.steps.length - 1 && (
              <Image
                alt=""
                aria-hidden
                className="absolute top-0 right-0 w-20 max-xl:hidden"
                src={sketchArrow}
                unoptimized
              />
            )}
            <p className="text-preset-6-mobile text-neutral-900 md:text-preset-6">
              {step}
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
