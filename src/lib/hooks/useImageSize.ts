// hooks/useImageSize.ts
import { useEffect, useState } from 'react';

export function useImageSize(src: string | null) {
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.src = src;
    img.onload = () => setSize({ width: img.naturalWidth, height: img.naturalHeight });
  }, [src]);

  return size;
}
