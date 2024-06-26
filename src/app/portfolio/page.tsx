'use client'
import React from 'react'
import { useRouter } from 'next/navigation';

const Catelogy = [
  {name: 'Certificate in Film marking (2022)', href: 'cert-film-marking'},
  {name: 'Certificate in Art and Design (2023)', href: 'cert-art-design',}
]

export default function Portfolio() {
  const router = useRouter();

  return (
    <main className='mx-auto w-[500px] h-[100vh]'>
      <div className=''>
        {Catelogy.map(({ name, href}) =>
          <button key={name} className='my-2 px-4 py-2 bg-gray-300 rounded-lg'
            onClick={() => router.push(`/portfolio/${href}`)}>{name}</button>
        )}
      </div>
    </main>
  )
}
