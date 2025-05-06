'use client'

import { usePathname, useRouter } from 'next/navigation';
import React from 'react'
import { classNameProps } from "@/types/props";

const BreadCrumbs = ({ className: outerCss = "" }: classNameProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const pathnameArray = pathname?.split("/").slice(1);

  return (
    <div className={outerCss}>
      <button className='px-2 py-1 rounded-md text-sm hover:bg-gray-300'
        onClick={() => router.push('/')}>Home</button>
      {pathnameArray?.map((path, index) => {
        const isLast = index === pathnameArray.length - 1;
        const herf = `/${pathnameArray.slice(0, index + 1).join('/')}`
        
        return (
          <span key={path} >
            <span>{' > '}</span>
            <button className={`px-2 py-1 rounded-md text-sm ${isLast ? '' : 'hover:bg-gray-300'}`}
              onClick={() => isLast || router.push(herf)}>{path}</button>
          </span>
        );
      })}
    </div>
  )
}

export default BreadCrumbs
