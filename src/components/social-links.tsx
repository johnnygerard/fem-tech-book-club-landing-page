import { Bluesky } from "@/components/svg/logos/bluesky";
import { LinkedIn } from "@/components/svg/logos/linked-in";
import { clsx } from "clsx";
import type { FC, SVGProps } from "react";

type SocialLink = {
  label: string;
  href: string;
  Logo: FC<SVGProps<SVGSVGElement>>;
};

const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Follow us on Bluesky",
    href: "https://bsky.app/profile/react.dev",
    Logo: Bluesky,
  },
  {
    label: "Follow us on LinkedIn",
    href: "https://www.linkedin.com/company/linkedin/",
    Logo: LinkedIn,
  },
];

export const SocialLinks: FC = () => (
  <ul className="flex items-center gap-6">
    {SOCIAL_LINKS.map(({ label, href, Logo }) => (
      <li key={label}>
        <a
          className={clsx(
            "-m-1 block rounded-sm p-1 text-neutral-0 transition",
            // Hover state
            "hover:opacity-60",
            // Focus ring
            "outline-2 outline-transparent focus-visible:outline-neutral-200",
          )}
          href={href}
          rel="noopener noreferrer"
          target="_blank"
        >
          <Logo aria-hidden className="size-6" />
          <span className="sr-only">{label}</span>
        </a>
      </li>
    ))}
  </ul>
);
