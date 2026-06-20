import logo from "@/assets/images/logo.svg";
import { Button } from "@/components/button";
import { Glow } from "@/components/glow";
import { Grid } from "@/components/svg/grid";
import { Star } from "@/components/svg/icons/star";
import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";

const AVATARS = [
  "/fem-tech-book-club-landing-page/social-proof/smiling-asian-man-avatar.png",
  "/fem-tech-book-club-landing-page/social-proof/smiling-man-glasses-orange-sweater.png",
  "/fem-tech-book-club-landing-page/social-proof/smiling-black-man-glasses-avatar.png",
];

export const HeroSection: FC = () => (
  <section
    className="relative isolate overflow-hidden bg-neutral-100 px-4 pt-6 pb-20 md:px-8 md:pt-8"
    id="hero-section"
  >
    <Glow className="bottom-0 left-1/2 -z-20 translate-y-1/2 xl:translate-x-72 xl:translate-y-1/3" />
    <Grid aria-hidden className="absolute inset-0 -z-10" />
    <div className="mx-auto flex max-w-296 flex-col justify-center gap-12 md:gap-16 xl:gap-20">
      <Link className="inline-block" href="/">
        <Image alt="Tech book club" src={logo} unoptimized />
      </Link>
      <div className="flex flex-col gap-16 xl:flex-row xl:items-center">
        <div className="flex flex-col gap-8 xl:w-142.5 xl:shrink-0">
          <div className="flex flex-col gap-6">
            <h1 className="bg-linear-107 from-light-salmon-500 from-[-11.37%] to-neutral-900 to-[61.84%] bg-clip-text text-preset-1-mobile text-transparent md:text-preset-1">
              Join the ultimate tech book club
            </h1>
            <p className="text-preset-5 text-neutral-700">
              Turn your reading time into learning time with fellow tech
              enthusiasts. Get curated recommendations, join vibrant
              discussions, and level up your skills one chapter at a time.
            </p>
          </div>
          <div className="flex flex-col gap-5 md:items-start">
            <Button className="w-full uppercase md:w-auto" icon="arrow-down">
              Review membership options
            </Button>
            <div className="flex items-center gap-3">
              <ul className="flex shrink-0 -space-x-1.25">
                {AVATARS.map((src) => (
                  <li key={src}>
                    <Image
                      alt=""
                      className="size-10 rounded-full ring-[1.5px] ring-neutral-0"
                      height={120}
                      loading="eager"
                      src={src}
                      width={120}
                    />
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-1">
                <div className="flex">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} />
                  ))}
                </div>
                <p className="text-preset-7 text-neutral-700">
                  200+ developers joined already
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="xl:flex-1">
          <Image
            alt="A group of diverse tech enthusiasts gathered around a table, smiling and discussing an open book together at a book club meeting."
            className="w-full rounded-md object-cover md:rounded-xl"
            height={1818}
            preload
            sizes="(min-width: 80rem) 34.375rem, 100vw"
            src="/fem-tech-book-club-landing-page/tech-book-club-discussion.png"
            width={1620}
          />
        </div>
      </div>
    </div>
  </section>
);
