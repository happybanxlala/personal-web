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
    if (pathname === "/") return "Home";

    return headerNavTitles.find((item) => pathname.includes(item.href))?.title ?? "";
  };

  return (
    <header className="flex px-40 py-3 mb-1 items-center justify-between shadow">
      <div>
        <Link href="/">
          <div className="flex items-center justify-between">
            <div className="mx-5 w-[50px] h-[50px] relative">
              <Image src={ASSETS_META_LOGO} alt={"logo"} fill className="object-contain"/>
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
