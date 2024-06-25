import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import MainContainer from "@/components/layout/main-container";
import Providers from "@/components/provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Welcome to happybanxlala's Page",
  description: "Personal webseit",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          {/* <Header /> */}
          <MainContainer>
            {children}
          </MainContainer>
        </Providers>
      </body>
    </html>
  );
}
