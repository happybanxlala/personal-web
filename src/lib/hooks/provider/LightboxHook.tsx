'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { wrap } from 'popmotion';
import Image from 'next/image';

interface LightboxContextType {
  open: (startIndex: number, group: string[]) => void;
  close: () => void;
}

const LightboxContext = createContext<LightboxContextType | undefined>(undefined);

export const useLightbox = () => {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error('useLightbox must be used within a LightboxProvider');
  return ctx;
};

const variants = {
  enter: (direction: number) => ({ x: direction > 0 ? 1000 : -1000, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction < 0 ? 1000 : -1000, opacity: 0 })
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => Math.abs(offset) * velocity;

export const LightboxProvider = ({ children }: { children: React.ReactNode }) => {
  const [group, setGroup] = useState<string[]>([]);
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);

  const open = (startIndex: number, images: string[]) => {
    setGroup(images);
    setIndex([startIndex, 0]);
  };
  const close = () => setGroup([]);
  const paginate = (dir: number) => setIndex(([i]) => [i + dir, dir]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!group.length) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') paginate(-1);
      if (e.key === 'ArrowRight') paginate(1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [group]);

  const idx = wrap(0, group.length, index);
  const src = group[idx];

  return (
    <LightboxContext.Provider value={{ open, close }}>
      {children}
      <AnimatePresence initial={false} custom={direction}>
        {group.length > 0 && (
          <div className="fixed inset-0 z-[9999] bg-black/80 w-full h-full">
            {/* 關閉按鈕右上角 */}
            <button
              onClick={close}
              className="absolute top-4 right-4 text-white text-2xl bg-white/20 hover:bg-white/40 rounded-full px-3 py-1"
            >×</button>

            <div className="w-full h-full flex justify-center items-center">
              {/* 左箭頭按鈕 */}
              <button onClick={(e) => { e.stopPropagation(); paginate(-1); }}
                className="bg-white/20 hover:bg-white/40 text-white rounded-full py-2 px-4">←</button>

              <motion.div
                className="flex items-center justify-center"
                key={index.toString()}
                custom={direction}
                initial="enter"
                animate="center"
                exit="exit"
                variants={variants}
                transition={{ x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                onClick={close}
              >
                <motion.div
                  key={index.toString()}
                  className="relative w-[90vw] h-[90vh] px-4 flex flex-col items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={1}
                  onDragEnd={(e, { offset, velocity }) => {
                    const swipe = swipePower(offset.x, velocity.x);
                    if (swipe < -swipeConfidenceThreshold) paginate(1);
                    else if (swipe > swipeConfidenceThreshold) paginate(-1);
                  }}
                >
                  <div className="relative w-full h-full max-w-[90vw] max-h-[90vh]">
                    <Image
                      src={src}
                      alt="lightbox"
                      fill
                      className="object-contain rounded"
                      unoptimized
                    />
                  </div>

                  <div className="mt-2 text-white text-sm italic">
                    {"圖片說明文字或其他資訊可以放在這裡"}
                  </div>

                  <div className="mt-1 text-white text-xs bg-black/40 px-3 py-1 rounded">
                    {idx + 1} / {group.length}
                  </div>
                </motion.div>
              </motion.div>

              {/* 右箭頭按鈕 */}
              <button onClick={(e) => { e.stopPropagation(); paginate(1); }}
                className="bg-white/20 hover:bg-white/40 text-white rounded-full py-2 px-4">→</button>
            </div>
          </div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
};
