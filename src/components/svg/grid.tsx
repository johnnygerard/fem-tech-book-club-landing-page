import type { FC, SVGProps } from "react";

export const Grid: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" {...props}>
    <defs>
      <pattern
        id="infinite-grid"
        width={30}
        height={30}
        patternUnits="userSpaceOnUse"
      >
        {/* Because the stroke is centered on its path and the outer half is clipped, the stroke width is set to 2.4 to achieve an effective width of 1.2. */}
        <path
          d="M 30 0 H 0 V 30"
          fill="none"
          stroke="rgba(10,13,22,0.04)"
          strokeWidth={2.4}
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#infinite-grid)" />
  </svg>
);
