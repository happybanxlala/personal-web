'use client'
import React from 'react'
import { useRouter } from 'next/navigation';
import Image from 'next/image'

const Catelogy = [
  { name: 'Certificate in Film marking (2022)', href: 'cert-film-marking' },
  { name: 'Certificate in Art and Design (2023)', href: 'cert-art-design', }
]

export default function Portfolio() {
  const router = useRouter();

  return (
    <main>
      <div className="relative h-screen pt-header">
        <div className="absolute h-full overflow-hidden">
          <Image src="/bg2.JPG" alt="bg2"
            width={1980} height={1980}
            className="object-cover h-full rotate-[15deg] scale-150 translate-y-20 bg-white opacity-30"
            />
        </div>
        
        <div className="absolute z-10 mx-auto pb-20 w-full h-full flex flex-col justify-end items-center">
          <div className="text-4xl font-bold m-5 underline decoration-white decoration-8 underline-offset-1">作品集</div>
          {Catelogy.map(({ name, href }) =>
            <button key={name} className='group my-2 px-4 py-2 bg-gray-100 rounded-lg'
              onClick={() => router.push(`/portfolio/${href}`)}>
                {name}
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                  {"->"}
                </span>
              </button>
          )}
        </div>
      </div>
    </main>
  )
}
