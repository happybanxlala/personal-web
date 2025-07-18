
'use client';
import React, { useState, Fragment } from 'react';
import Image from 'next/image';
import { Dialog, Transition } from '@headlessui/react';
import { classNameProps } from '@/types/props';
import clsx from 'clsx';

type ImageItem = { src: string; alt: string };

interface Props extends classNameProps {
  height?: number;
  images: ImageItem[];
};

const MAX_HEIGHT = 75;
const MIN_HEIGHT = 20;

export const MyLightbox = ({ className: outerCss, images, height = 40 }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (idx: number) => {
    setCurrentIndex(idx);
    setIsOpen(true);
  };
  const closeModal = () => setIsOpen(false);
  const prev = () => setCurrentIndex((currentIndex + images.length - 1) % images.length);
  const next = () => setCurrentIndex((currentIndex + 1) % images.length);

  const checkedHeightCss = () => {
    if (height < MIN_HEIGHT)
      return 'h-' + MIN_HEIGHT.toString();

    if (height > MAX_HEIGHT)
      return 'h-' + MAX_HEIGHT.toString();

    return 'h-' + height.toString();
  }

  return (
    <>
      <div className={outerCss}>
        {images.map((img, idx) => (
          <div key={idx} className={clsx(checkedHeightCss(), "relative w-full cursor-pointer")}>
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover rounded-lg"
              onClick={() => openModal(idx)}
            />
          </div>
        ))}
      </div>

      {(images.length > 0) && <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-70" />
          </Transition.Child>

          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="relative max-w-3xl w-full">
                <button
                  className="absolute top-2 right-2 text-white text-2xl"
                  onClick={closeModal}
                >
                  &times;
                </button>

                <div className="relative w-full h-[75vh]">
                  <Image
                    src={images[currentIndex].src}
                    alt={images[currentIndex].alt}
                    fill
                    className="object-contain"
                  />
                </div>

                <div className="flex justify-between mt-4">
                  <button
                    onClick={prev}
                    className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                  >
                    上一張
                  </button>
                  <button
                    onClick={next}
                    className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                  >
                    下一張
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
      }
    </>
  );
};