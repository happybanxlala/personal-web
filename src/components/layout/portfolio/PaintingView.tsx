import ThumbsGallery from '@/components/ui/thumbs-gallery';
import React from 'react'

const prefixPath = '/assets/cert-art/painting/';
const images = [
  { filename: prefixPath + 'IMG_6648.jpeg', 
    info: {
      media: 'Acrylic',
      limit: 'limited palette: Red, Yellow, Blue, White',
    }
  },
  { filename: prefixPath + 'IMG_6723.jpeg', 
    info: {
      media: 'Acrylic',
      limit: 'limited palette: Deep purple, Orange, Black, White',
    }
  },
  { filename: prefixPath + 'IMG_7016.jpeg', 
    info: {
      media: 'Acrylic',
      limit: 'full palette'
    }
  },
  { filename: prefixPath + 'IMG_7064.jpeg', 
    info: {
      media: 'Acrylic',
      limit: 'full palette'
    }
  },
  { filename: prefixPath + 'IMG_7129.jpeg', 
    info: {
      media: 'Acrylic',
      limit: 'limited palette: Blue, Orange, Black, White',
    }
  },
  { filename: prefixPath + 'IMG_7132.jpeg', 
    info: {
      media: 'Acrylic',
      limit: 'full palette'
    }
  },
]

export default function PaintingView() {
  return (
    <ThumbsGallery images={images}/>
  )
}
