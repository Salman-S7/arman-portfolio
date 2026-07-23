import Image from "next/image";
import { classNames } from "@/lib/class-names";
import type { ImageAsset } from "@/types";

type ArtworkImageProps = {
  image: ImageAsset;
  sizes: string;
  className?: string;
  preload?: boolean;
};

export function ArtworkImage({
  image,
  sizes,
  className,
  preload = false,
}: ArtworkImageProps) {
  return (
    <Image
      alt={image.alt}
      className={classNames("home-artwork-image", className)}
      fetchPriority={preload ? "high" : undefined}
      height={image.height}
      preload={preload}
      sizes={sizes}
      src={image.src}
      style={{ objectPosition: image.objectPosition }}
      width={image.width}
    />
  );
}
