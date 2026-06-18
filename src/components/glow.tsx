import { clsx } from "clsx";
import type { ComponentPropsWithoutRef, FC } from "react";

type Props = ComponentPropsWithoutRef<"div">;

export const Glow: FC<Props> = ({ className, ...props }) => (
  <div
    aria-hidden
    className={clsx(
      "absolute size-171 rounded-full bg-[#9CC9DA] opacity-40 blur-[100px]",
      className,
    )}
    {...props}
  />
);
