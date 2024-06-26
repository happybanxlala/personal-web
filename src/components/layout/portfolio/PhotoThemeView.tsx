import ThumbsGallery from '@/components/ui/thumbs-gallery';
import React from 'react'

const prefixPath = '/assets/cert-art/photography/ass1/';
const photos = [
  {
    filename: prefixPath + '1_Portrait.JPG', description: 'Portrait',
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 6400',
      aperture: 'f/4',
      exposure: '1/250s',
      focal: '74mm',
    }
  },
  {
    filename: prefixPath + '2_Still Life.JPG', description: 'Still Life',
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 4000',
      aperture: 'f/4',
      exposure: '1/100s',
      focal: '105mm',
    }
  },
  {
    filename: prefixPath + '3_Black and white.JPG', description: 'Black and white',
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 400',
      aperture: 'f/8',
      exposure: '1/125s',
      focal: '24mm',
    }
  },
  {
    filename: prefixPath + '4_Landscape.JPG', description: 'Landscape',
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 200',
      aperture: 'f/8',
      exposure: '1/125s',
      focal: '25mm',
    }
  },
  {
    filename: prefixPath + '5_Architectural.JPG', description: 'Architectural',
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 800',
      aperture: 'f/10',
      exposure: '1/20s',
      focal: '25mm',
    }
  },
  {
    filename: prefixPath + '6_Floral.JPG', description: 'Floral',
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 250',
      aperture: 'f/4.5',
      exposure: '1/160s',
      focal: '105mm',
    }
  },
  {
    filename: prefixPath + '7_Sunrise Sunset.JPG', description: 'Sunrise/ Sunset',
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 1000',
      aperture: 'f/8',
      exposure: '1/500s',
      focal: '105mm',
    }
  },
  {
    filename: prefixPath + '8_Night Scenery.JPG', description: 'Night Scenery',
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 100',
      aperture: 'f/8',
      exposure: '20s',
      focal: '28mm',
    }
  },
  {
    filename: prefixPath + '9_Use of Flash.JPG', description: 'Use of Flash',
    info: {
      device: 'SONY ILCE-7M3',
      lens: 'FE 24-105mm F4 G OSS',
      iso: 'ISO 50',
      aperture: 'f/8',
      exposure: '20s',
      focal: '46mm',
    }
  },
]

export default function PhotoThemeView() {
  return (
    <ThumbsGallery images={photos} />
  )
}