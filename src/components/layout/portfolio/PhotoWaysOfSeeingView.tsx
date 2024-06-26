import ThumbsGallery from '@/components/ui/thumbs-gallery'
import React from 'react'

const prefixPath = '/assets/cert-art/photography/ass2/';
const photos = [
  { filename: prefixPath + 'Ways of Seeing_1.JPG', 
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 80',
      aperture: 'f/4',
      exposure: '1/160s',
      focal: '55mm',
    }
   },
  { filename: prefixPath + 'Ways of Seeing_2.JPG', 
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 100',
      aperture: 'f/4',
      exposure: '1/200s',
      focal: '55mm',
    } },
  { filename: prefixPath + 'Ways of Seeing_3.JPG', 
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 100',
      aperture: 'f/4',
      exposure: '1/250s',
      focal: '49mm',
    } },
]
const title = '渴望．期待．承諾'
const context = 
`恭喜你！你已經走進⼀個充滿溫暖的實驗農場
這裡的果疏裝置就如你所⾒
平平無其，只是比超市看到的⼤⼀點，硬⼀點
但你走進這裡，和看到這段⽂字，你所看的都會和我⼀樣

果蔬們都帶點⼈性的溫度
為什麼？因為他們都被來這裡的⼈們都影響著
渴望著、期待著、秉持著承諾
`;

export default function PhotoWaysOfSeeingView() {
  return (
    <>
      <ThumbsGallery images={photos}/>
      <div className='py-5 px-5 md:px-10 whitespace-pre-line bg-gray-500/20'>
        <h3 className='mb-3 text-2xl font-bold'>{title}</h3>
        <p>{context}</p>
        <p className='text-right text-gray-900'>-- Ways of Seeings</p>
      </div>
    </>
  )
}
