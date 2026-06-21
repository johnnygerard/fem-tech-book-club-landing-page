import { AvatarList } from "@/components/avatar-list";
import { Button } from "@/components/button";
import { SocialLinks } from "@/components/social-links";
import { Grid } from "@/components/svg/grid";
import { Star } from "@/components/svg/icons/star";
import { hero, footer as t } from "@/content/home.json";
import type { FC } from "react";

export const FooterSection: FC = () => (
  <footer
    className="relative isolate overflow-hidden rounded-t-2xl bg-neutral-900 pt-12 text-neutral-0 md:pt-16 xl:pt-20"
    id="footer-section"
  >
    <Grid aria-hidden className="absolute inset-0 -z-10" theme="dark" />
    <div className="flex flex-col items-center gap-16">
      <div className="mx-auto flex w-full max-w-85 flex-col items-center gap-10 px-4 text-center md:max-w-188.25 md:px-8 xl:px-0">
        <h2 className="text-preset-2-mobile text-neutral-100 md:max-w-171.25 md:text-preset-2">
          {t.title}
        </h2>
        <div className="flex flex-col items-center gap-6">
          <Button
            asChild
            className="w-full uppercase md:w-auto"
            icon="arrow-up"
            variant="alternate"
          >
            <a href="#pricing-section">{hero.cta}</a>
          </Button>
          <div className="flex items-center gap-3 text-left">
            <AvatarList />
            <div className="flex flex-col gap-1">
              <span className="sr-only">Rated 5 out of 5 stars.</span>
              <div aria-hidden className="flex gap-0.5">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star className="size-7" key={index} />
                ))}
              </div>
              <p className="text-preset-7 text-neutral-0">{hero.socialProof}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full max-w-85 flex-col items-center gap-4 border-t border-neutral-700 px-8 py-6 md:max-w-none md:flex-row md:justify-between xl:max-w-292.5 xl:px-0">
        <p className="text-preset-7">{t.copyright}</p>
        <SocialLinks />
      </div>
    </div>
  </footer>
);
