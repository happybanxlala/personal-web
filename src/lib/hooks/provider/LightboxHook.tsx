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

// 定義動畫變化的變數，依照滑動方向決定進出場方向
const variants = {
  enter: (direction: number) => ({ x: direction > 0 ? 1000 : -1000, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction < 0 ? 1000 : -1000, opacity: 0 })
};

// 根據滑動距離與速度來計算翻頁觸發條件
const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => Math.abs(offset) * velocity;

export const LightboxProvider = ({ children }: { children: React.ReactNode }) => {
  const [group, setGroup] = useState<string[]>([]); // 存放圖片群組
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]); // 控制目前顯示圖片索引與切換方向

  const open = (startIndex: number, images: string[]) => {
    setGroup(images);
    setIndex([startIndex, 0]);
  };
  const close = () => setGroup([]);
  const paginate = (dir: number) => setIndex(([i]) => [i + dir, dir]);

  // 鍵盤控制：ESC 關閉、左右鍵切換圖片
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

  const idx = wrap(0, group.length, index); // 使用 popmotion 包裝索引值，支援循環切換
  const src = group[idx];

  return (
    <LightboxContext.Provider value={{ open, close }}>
      {children}
      <AnimatePresence initial={false} custom={direction}>
        {group.length > 0 && (
          <div className="fixed inset-0 z-[9999] bg-black/80 w-full h-full flex justify-center items-center">
            {/* 左箭頭按鈕 */}
            <button onClick={(e) => { e.stopPropagation(); paginate(-1); }}
              className="bg-white/20 hover:bg-white/40 text-white rounded-full py-2 px-4">←</button>

            {/* 動畫容器 */}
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
              {/* 拖曳圖片區塊 */}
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
                {/* 圖片顯示區域，使用 fill 並搭配容器控制尺寸 */}
                <div className="relative w-full h-full max-w-[90vw] max-h-[90vh]">
                  <Image
                    src={src}
                    alt="lightbox"
                    fill
                    className="object-contain rounded"
                    unoptimized
                  />
                </div>

                {/* 圖片說明文字 */}
                <div className="mt-2 text-white text-sm italic">
                  {"圖片說明文字或其他資訊可以放在這裡"} {/* TODO */}
                </div>

                {/* 圖片索引顯示 */}
                <div className="mt-1 text-white text-xs bg-black/40 px-3 py-1 rounded">
                  {idx + 1} / {group.length}
                </div>
              </motion.div>
            </motion.div>

            {/* 右箭頭按鈕 */}
            <button onClick={(e) => { e.stopPropagation(); paginate(1); }}
              className="bg-white/20 hover:bg-white/40 text-white rounded-full py-2 px-4">→</button>
          </div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
};
