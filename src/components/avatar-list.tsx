import { avatars } from "@/image-kit/data.json";
import Image from "next/image";
import type { FC } from "react";

export const AvatarList: FC = () => (
  <ul className="flex shrink-0 -space-x-1.25">
    {avatars.map(({ height, src, width }) => (
      <li key={src}>
        <Image
          alt=""
          className="size-10 rounded-full ring-[1.5px] ring-neutral-0"
          height={height}
          loading="eager"
          fetchPriority="low"
          src={src}
          width={width}
        />
      </li>
    ))}
  </ul>
);
