'use client'

import { LightboxProvider } from '@/lib/hooks/provider/LightboxHook'
import { ThemeProvider } from 'next-themes'
import React from 'react'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    //init theme
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <LightboxProvider>
        {children}
      </LightboxProvider>
    </ThemeProvider>
  )
}
