import ThumbsGallery from '@/components/ui/thumbs-gallery'
import React from 'react'

const prefixPath = '/assets/cert-art/photography/ass2/';
const photos = [
  { filename: prefixPath + 'City Beats_1.JPG', 
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 5000',
      aperture: 'f/6.3',
      exposure: '1/160s',
      focal: '94mm',
    } },
  { filename: prefixPath + 'City Beats_2.JPG', 
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 400',
      aperture: 'f/4',
      exposure: '1/160s',
      focal: '51mm',
    } },
  { filename: prefixPath + 'City Beats_3.JPG', 
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 500',
      aperture: 'f/4',
      exposure: '1/160s',
      focal: '63mm',
    } },
  { filename: prefixPath + 'City Beats_4.JPG', 
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 320',
      aperture: 'f/9',
      exposure: '1/250s',
      focal: '46mm',
    } },
  { filename: prefixPath + 'City Beats_5.JPG', 
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 5000',
      aperture: 'f/5.6',
      exposure: '1/250s',
      focal: '51mm',
    } },
  { filename: prefixPath + 'City Beats_6.JPG', 
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 3200',
      aperture: 'f/5.6',
      exposure: '1/10s',
      focal: '34mm',
    } },
]
const title = '機不離⾝'
const context = 
`⼤家好！我是⼩怡
和⼤部份香港⼈⼀樣，是平凡的打⼯族
我們都習慣把握著每⼀分、每⼀秒
盡量休息、盡量拼搏、盡量娛樂、盡量留意、盡量嘆息

⼿機，快速被發展成多功能集在⼀⾝的機器
有時帶點溫暖、有時充滿冷漠
這是⼿機最厲害的地⽅、成為了城市⼈的全世界
`;

export default function PhotoCityBeatsView() {
  return (
    <>
      <ThumbsGallery images={photos} />
      <div className='py-5 px-5 md:px-10 whitespace-pre-line bg-gray-500/20'>
        <h3 className='mb-3 text-2xl font-bold'>{title}</h3>
        <p>{context}</p>
        <p className='text-right text-gray-900'>-- City Beats</p>
      </div>
    </>
  )
}
