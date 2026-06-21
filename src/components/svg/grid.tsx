import { useId, type FC, type SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & {
  theme?: "light" | "dark";
};

export const Grid: FC<Props> = ({ theme = "light", ...props }) => {
  const patternId = useId();

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      opacity={theme === "dark" ? 0.5 : 1}
      {...props}
    >
      <defs>
        <pattern
          id={patternId}
          width={30}
          height={30}
          patternUnits="userSpaceOnUse"
        >
          {/* Because the stroke is centered on its path and the outer half is clipped, the stroke width is set to 2.4 to achieve an effective width of 1.2. */}
          <path
            d="M 30 0 H 0 V 30"
            fill="none"
            stroke={theme === "light" ? "rgba(10,13,22)" : "#fff"}
            strokeOpacity={0.04}
            strokeWidth={2.4}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
};
