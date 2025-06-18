import { classNameProps } from "@/types/props";
import { useCallback, useEffect, useState } from "react";
import Image from 'next/image';

import useEmblaCarousel, { UseEmblaCarouselType } from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { PrevButton, NextButton, usePrevNextButtons } from "./EmblaCarouselArrowButtons";
import { useLightbox } from "@/lib/hooks/provider/LightboxHook";

interface Props extends classNameProps {
  slug: string;
}

// DailyCarousel: 使用 Embla Carousel

export default function DailyCarousel({ className: outerCss, slug }: Props) {
  const [albums, setAlbums] = useState<string[]>([]);
  const { open } = useLightbox();

  useEffect(() => {
    fetch(`/assets/albums/circle-trek/taiwan/${slug}/albums.json`)
      .then((res) => res.json())
      .then((data: string[]) => setAlbums(data));
  }, [slug]);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' }, [
    AutoScroll({ playOnInit: true, speed: 0.5 }),
  ]);

  const [isPlaying, setIsPlaying] = useState(true);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi as UseEmblaCarouselType | undefined);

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

  const handlePause = () => {
    const autoScroll = emblaApi?.plugins()?.autoScroll;
    if (autoScroll?.isPlaying()) {
      autoScroll.stop();
    }
  };

  const handleResume = () => {
    const autoScroll = emblaApi?.plugins()?.autoScroll;
    if (autoScroll && isPlaying) {
      autoScroll.play();
    }
  };

  return (
    <div
      className={outerCss}
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      onTouchStart={handlePause}
      onTouchEnd={handleResume}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex h-44 items-center">
          {albums.map((src, index) => (
            <div className="flex-none mx-2" key={src}>
              <div className="relative h-40 w-auto transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-carousel-outline rounded"
                onClick={() => open(index, albums)}>
                <Image
                  src={src}
                  alt="Cover Image"
                  height={160} // 約等於 h-40
                  width={0}    // 寬度設為 0 → 讓比例由圖片原始尺寸決定
                  className="h-40 w-auto rounded object-cover cursor-zoom-in"
                  unoptimized // 可選，用來略過圖片優化階段
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Control  */}
      <div className="hidden">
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
    </div>
  );
}
