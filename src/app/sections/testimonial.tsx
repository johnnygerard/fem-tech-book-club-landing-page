import { Star } from "@/components/svg/icons/star";
import { testimonial as t } from "@/content/home.json";
import type { FC } from "react";

export const TestimonialSection: FC = () => (
  <section className="px-4 md:px-8 xl:px-0" id="testimonial-section">
    <div className="mx-auto flex max-w-242.5 flex-col gap-8 xl:items-center">
      <h2 className="sr-only">Member testimonial</h2>
      <span className="sr-only">Rated {t.rating} out of 5 stars.</span>
      <div aria-hidden className="flex gap-1.5">
        {Array.from({ length: t.rating }, (_, index) => (
          <Star className="size-7" key={index} />
        ))}
      </div>
      <figure className="flex flex-col gap-8 xl:items-center">
        <blockquote>
          <p className="text-preset-3-mobile text-neutral-900 md:text-preset-3 xl:text-center">
            “{t.quote}”
          </p>
        </blockquote>
        <figcaption className="text-preset-5 text-neutral-700 xl:text-center">
          {t.author}
        </figcaption>
      </figure>
    </div>
  </section>
);
