import type { FC, SVGProps } from "react";

export const ArrowDown: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M3.96001 14.456L4.68001 11.336C5.90401 11.456 7.00801 11.84 7.94401 12.536C8.88001 13.232 9.52801 14.048 9.84001 15.032V3.17603H12.6V15.032C13.272 13.088 15.288 11.552 17.76 11.336L18.48 14.456C15.096 14.576 12.96 16.568 12.6 20H9.84001C9.48001 16.544 7.34401 14.576 3.96001 14.456Z"
      fill="currentColor"
    />
  </svg>
);
