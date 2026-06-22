import Image from "next/image";
import type { FC } from "react";

const IMAGE_BASE_PATH = "/fem-tech-book-club-landing-page/social-proof";

const IMAGE_FILENAMES = [
  "smiling-asian-man-avatar.png",
  "smiling-man-glasses-orange-sweater.png",
  "smiling-black-man-glasses-avatar.png",
];

export const AvatarList: FC = () => (
  <ul className="flex shrink-0 -space-x-1.25">
    {IMAGE_FILENAMES.map((fileName) => (
      <li key={fileName}>
        <Image
          alt=""
          className="size-10 rounded-full ring-[1.5px] ring-neutral-0"
          height={120}
          loading="eager"
          fetchPriority="low"
          src={`${IMAGE_BASE_PATH}/${fileName}`}
          width={120}
        />
      </li>
    ))}
  </ul>
);
