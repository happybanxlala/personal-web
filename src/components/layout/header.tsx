"use client";

import { ASSETS_META_LOGO } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import ThemeSwitch from "../ui/theme-switch";
import MobileNav from "../ui/mobile-nav";
import { usePathname } from "next/navigation";
import { headerNavLinks, headerNavTitles } from "@/lib/headerNavMapping";

export default function Header() {
  const pathname = usePathname();

  const getTitle = () => {
    if (pathname === "/") return "";

    return headerNavTitles.find((item) => pathname.includes(item.href))?.title ?? "";
  };

  return (
    //TODO: scroll effect
    <header className="fixed w-full top-0 z-50 flex mb-1 px-4 py-3 items-center justify-between shadow bg-white">
      <div>
        <Link href="/">
          <div className="flex items-center justify-between">
            {/* <div className="mx-5 w-[50px] h-[50px] relative">
              <Image src={ASSETS_META_LOGO} alt={"logo"} fill className="object-contain"/>
            </div> */}
            <div className="tracking-widest text-lg font-semibold">
              happybanxlala.me
            </div>
            <div className="hidden h-6 text-xl font-semibold sm:block">
              {getTitle()}
            </div>
          </div>
        </Link>
      </div>
      <div className="flex items-center space-x-4 leading-5 sm:space-x-6">
        {headerNavLinks
          .filter( link => link.href !== "/")
          .map( link => (
            <Link
              key={link.title}
              href={link.href}
              className="hidden font-medium sm:block"
            >
              {link.title}
            </Link>
          ))}
        {/* <ThemeSwitch /> */}
        <MobileNav />
      </div>
    </header>
  );
}
