import React, { CSSProperties, useState } from 'react'
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';
import { classNameProps } from '@/types/props';
import Image from 'next/image';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

interface Props extends classNameProps{
  images: { filename: string, description?: string, info?: Object }[],
}

const ThumbsGallery = ({ images, className: outerCss = "" }: Props) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div className={outerCss}>
      <div className='px-3 bg-black'>
        <Swiper
          style={{
            '--swiper-navigation-color': '#fff',
          } as CSSProperties}
          spaceBetween={10}
          navigation={true}
          thumbs={{ swiper: thumbsSwiper }}
          modules={[FreeMode, Navigation, Thumbs]}
          className='bg-black'
          onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
        >
          {images.map((img) => {
            return (
              <SwiperSlide key={img.filename} className='relative'>
                <Image src={img.filename}
                  alt={img.filename} width={800} height={800}
                  className='my-5 aspect-[4/3] object-contain object-center' />

                {images[activeSlide].info &&
                  <div className='pt-1 text-xs text-gray-300'>
                    {Object.values(images[activeSlide].info!).join(' | ')}
                  </div>
                }

                <div className='absolute bottom-6 left-0 px-2 text-xl text-gray-200 font-bold'>
                  {img.description ?? ''}
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>
        <Swiper
          onSwiper={setThumbsSwiper}
          spaceBetween={10}
          slidesPerView={3}
          breakpoints={{
            480: { slidesPerView: 4 },
            640: { slidesPerView: 5 }
          }}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Navigation, Thumbs]}
        >
          {images.map((img) => {
            return (
              <SwiperSlide key={img.filename}>
                <Image src={img.filename}
                  alt={img.filename} width={400} height={200}
                  className='py-2 h-[80px] sm:h-[100px] w-full object-cover' />

              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>


    </div>
  )
}

export default ThumbsGallery
