import { classNameProps } from "@/types/props";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel, { EmblaCarouselType } from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";

interface Props extends classNameProps {
  slug: string;
}

// DailyCarousel: 使用 Embla Carousel 並以 Tailwind CSS 取代自訂樣式
export default function DailyCarousel({ className: outerCss, slug }: Props) {
  const [albums, setAlbums] = useState<string[]>([]);

  useEffect(() => {
    fetch(`/assets/albums/circle-trek/taiwan/${slug}/albums.json`)
      .then((res) => res.json())
      .then((data: string[]) => setAlbums(data));
  }, [slug]);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    AutoScroll({ playOnInit: false }),
  ]);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi as EmblaCarouselType | undefined);

  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAutoplay = useCallback(() => {
    const autoScroll = emblaApi?.plugins()?.autoScroll;
    if (!autoScroll) return;

    if (autoScroll.isPlaying()) {
      autoScroll.stop();
      setIsPlaying(false);
    } else {
      autoScroll.play();
      setIsPlaying(true);
    }
  }, [emblaApi]);

  return (
    <div className={outerCss}>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-2">
          {albums.map((src) => (
            <div className="flex-none basis-[45%]" key={src}>
              <img
                src={src}
                alt="Cover Image"
                className="h-40 w-full rounded object-cover"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          <PrevButton
            onClick={onPrevButtonClick}
            disabled={prevBtnDisabled}
          />
          <NextButton
            onClick={onNextButtonClick}
            disabled={nextBtnDisabled}
          />
        </div>
        <button
          onClick={toggleAutoplay}
          className="rounded-full border px-4 py-1"
          type="button"
        >
          {isPlaying ? "Stop" : "Start"}
        </button>
      </div>
    </div>
  );
}
