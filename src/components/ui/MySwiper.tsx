/* eslint-disable react-hooks/exhaustive-deps */
/* https://swiperjs.com/demos */

import React, { useEffect, useState } from 'react'

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Autoplay, EffectFade, Keyboard, Pagination} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import Image from 'next/image';

// const imgs = [
//   '/assets/image/c-1.JPG',
//   '/assets/image/c-2.JPG',
//   '/assets/image/c-3.JPG',
//   '/assets/image/c-4.JPG'
// ]

const MySwiper = ({slug}: {slug:string}) => {

  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    // 請求 API 獲取圖片列表
    // fetch(`/api/albums/circle-trek/taiwan/${slug}`) //API
    fetch(`/assets/albums/circle-trek/taiwan/${slug}/paths.json`) //read JSON
      .then((res) => res.json())
      .then((data) => setAlbums(data));
  }, []);

  return (
    <Swiper
      modules={[Pagination, EffectFade, Keyboard, Autoplay]}
      pagination={{
        clickable: true,
        dynamicBullets: true,
      }}
      effect={'fade'}
      keyboard={{
        enabled: true,
      }}
      centeredSlides={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
    >
      {
        albums && albums.map((img) => {
          return (
            <SwiperSlide key={img}>
              <div className='bg-gray-900'>
                <Image
                  src={img}
                  alt={`Cover Image`}
                  width={1280} height={960}
                  className="object-contain h-[350px] sm:object-cover sm:h-[500px] object-center"
                />
              </div>
            </SwiperSlide>
          )
        })
      }
    </Swiper>
  )
}

export default MySwiper
