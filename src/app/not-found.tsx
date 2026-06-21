import logo from "@/assets/images/logo.svg";
import { Button } from "@/components/button";
import { Glow } from "@/components/glow";
import { Grid } from "@/components/svg/grid";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
};

const NotFoundPage: FC = () => (
  <main className="relative isolate flex min-h-dvh overflow-hidden bg-neutral-100 px-4 py-6 md:px-8 md:py-8">
    <Glow className="bottom-0 left-1/2 -z-20 translate-y-1/2 xl:translate-x-72 xl:translate-y-1/3" />
    <Grid aria-hidden className="absolute inset-0 -z-10" />
    <div className="mx-auto flex w-full max-w-296 flex-col gap-16 md:gap-20">
      <Link
        className="w-fit rounded-sm outline-2 outline-offset-4 outline-transparent transition-colors focus-visible:outline-neutral-700"
        href="/"
      >
        <Image alt="Tech book club" src={logo} unoptimized />
      </Link>
      <section className="flex flex-1 flex-col justify-center gap-8 pb-16 md:max-w-150 xl:pb-24">
        <div className="flex flex-col gap-6">
          <p className="text-preset-7 text-neutral-700 uppercase">404</p>
          <h1 className="bg-linear-107 from-light-salmon-500 from-[-11.37%] to-neutral-900 to-[61.84%] bg-clip-text text-preset-1-mobile text-transparent md:text-preset-1">
            This chapter is missing
          </h1>
          <p className="text-preset-5 text-neutral-700">
            The page you are looking for may have moved, or the link no longer
            exists.
          </p>
        </div>
        <Button asChild className="w-full uppercase md:w-auto">
          <Link href="/">Return home</Link>
        </Button>
      </section>
    </div>
  </main>
);

export default NotFoundPage;
