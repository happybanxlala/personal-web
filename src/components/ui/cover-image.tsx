import { ASSETS_ARTICLES_COVIMG_PRELOC, ASSETS_PHOTO_NOT_FOUND } from "@/lib/constants";
import cn from "classnames";
import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  src?: string;
  url?: string;
};

const CoverImage = ({ title, src, url }: Props) => {
  const image = (
    <Image
      src={src ? `${ASSETS_ARTICLES_COVIMG_PRELOC}${src}` : ASSETS_PHOTO_NOT_FOUND}
      alt={`Cover Image for ${title}`}
      className={
        cn(
          "shadow-sm w-full",
          { "hover:shadow-lg transition-shadow duration-200": url }
        )
      }
      width={1300}
      height={630}
    />
  );

  return (
    <div className="sm:mx-0">
      {url ? (
        <Link href={url} aria-label={title}>
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  );
};

export default CoverImage;
