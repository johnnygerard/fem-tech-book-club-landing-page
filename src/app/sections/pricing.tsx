import { Button } from "@/components/button";
import { Glow } from "@/components/glow";
import { Check } from "@/components/svg/icons/check";
import { pricing as t } from "@/content/home.json";
import { clsx } from "clsx";
import type { FC } from "react";

export const PricingSection: FC = () => (
  <section
    className="scroll-mt-8 px-4 md:scroll-mt-10 md:px-8 xl:scroll-mt-16 xl:px-0"
    id="pricing-section"
  >
    <div className="mx-auto flex max-w-85 flex-col gap-6 md:max-w-176 md:gap-10 xl:max-w-242.5 xl:gap-16">
      <h2 className="text-preset-2-mobile text-neutral-900 md:text-preset-2 xl:text-center">
        {t.title}
      </h2>
      <div className="flex flex-col gap-6 md:flex-row md:flex-wrap md:items-center xl:flex-nowrap">
        {t.plans.map((plan) => (
          <article
            className={clsx(
              "relative isolate flex flex-col gap-8 overflow-hidden rounded-lg border border-neutral-200 p-6 md:w-85 md:shrink-0",
              plan.highlighted
                ? "bg-neutral-100 xl:w-87.5 xl:flex-none xl:py-10"
                : "bg-neutral-0 xl:flex-1",
            )}
            key={plan.name}
          >
            {plan.highlighted && <Glow className="top-50.5 left-6 -z-10" />}
            <div className="flex flex-col gap-6">
              <h3 className="text-preset-4 text-neutral-900">{plan.name}</h3>
              <div className="flex items-center gap-2">
                <p className="text-preset-2-mobile text-neutral-900">
                  {plan.price}
                </p>
                {plan.period && (
                  <p className="text-preset-5 text-neutral-700">
                    {plan.period}
                  </p>
                )}
              </div>
              <div aria-hidden className="h-px bg-neutral-200" />
              <ul className="flex flex-col gap-4">
                {plan.features.map((feature) => (
                  <li className="flex items-center gap-3" key={feature}>
                    <span
                      aria-hidden
                      className="flex size-6 shrink-0 items-center justify-center rounded-sm border-2 border-neutral-700 text-neutral-700"
                    >
                      <Check className="size-5" />
                    </span>
                    <p className="text-preset-5 text-neutral-700">{feature}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Button asChild className="w-full uppercase">
              <a href={plan.href}>{plan.cta}</a>
            </Button>
          </article>
        ))}
      </div>
    </div>
  </section>
);
