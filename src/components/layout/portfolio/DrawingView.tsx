import ThumbsGallery from '@/components/ui/thumbs-gallery';
import React from 'react'

const prefixPath = '/assets/cert-art/drawing/';
const images = [
  { filename: prefixPath + 'IMG_4994.jpeg' },
  { filename: prefixPath + 'IMG_4995.jpeg' },
  { filename: prefixPath + 'IMG_4996.jpeg' },
  { filename: prefixPath + 'IMG_4997.jpeg' },
  { filename: prefixPath + 'IMG_4998.jpeg' },
  { filename: prefixPath + 'IMG_4999.jpeg' },
]

export default function DrawingView() {

  return (
    <ThumbsGallery images={images}/>
  )
}
