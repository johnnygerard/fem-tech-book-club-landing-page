import { ArrowDown } from "@/components/svg/icons/arrow-down";
import { ArrowUp } from "@/components/svg/icons/arrow-up";
import { clsx } from "clsx";
import { Slot } from "radix-ui";
import type { ComponentPropsWithoutRef, FC } from "react";

type Props = ComponentPropsWithoutRef<"button"> & {
  asChild?: boolean;
  variant?: "primary" | "alternate";
  icon?: "arrow-up" | "arrow-down";
};

export const Button: FC<Props> = ({
  asChild = false,
  variant = "primary",
  icon,
  className,
  children,
  type,
  ...props
}) => {
  const Component = asChild ? Slot.Root : "button";

  return (
    <Component
      className={clsx(
        // Layout
        "flex items-center justify-center gap-4 rounded-lg px-6 py-5",
        // Inside border
        "ring-2 ring-current ring-inset",
        // Shared styles
        "bg-linear-to-r text-preset-6 transition outline-none",
        {
          primary: [
            "text-neutral-900",
            // Background
            "from-light-salmon-50 to-light-salmon-50",
            "hover:from-light-salmon-100 focus-visible:from-light-salmon-100",
            "active:from-light-salmon-100 active:to-light-salmon-100",
            // Focus ring
            "focus-visible:shadow-[0_0_0_3px_var(--color-neutral-0),0_0_0_5px_var(--color-neutral-700)]",
          ],
          alternate: [
            "text-neutral-0",
            // Background
            "from-neutral-900 to-neutral-900",
            "hover:from-neutral-700 focus-visible:from-neutral-700",
            "active:from-neutral-700 active:to-neutral-700",
            // Focus ring
            "focus-visible:shadow-[0_0_0_3px_var(--color-neutral-900),0_0_0_5px_var(--color-neutral-200)]",
          ],
        }[variant],
        className,
      )}
      type={type ?? (asChild ? undefined : "button")}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      {icon === "arrow-up" && <ArrowUp />}
      {icon === "arrow-down" && <ArrowDown />}
    </Component>
  );
};
