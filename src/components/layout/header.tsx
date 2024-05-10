import { ASSETS_META_LOGO } from "@/lib/constants";
import headerNavLinks from "@/lib/headerNavLinks";
import Image from "next/image";
import Link from "next/link";
import ThemeSwitch from "../ui/theme-switch";
import MobileNav from "../ui/mobile-nav";

type Props = {
  title?: string;
};

export default function Header({ title = "" }: Props) {
  return (
    <header className="flex items-center justify-between py-10">
      <div>
        <Link href="/" >
          <div className="flex items-center justify-between">
            <div className="mr-3">
              <Image src={ASSETS_META_LOGO} alt={"logo"} width={100} height={100} />
            </div>
            <div className="hidden h-6 text-2xl font-semibold sm:block">
              {title}
            </div>
          </div>
        </Link>
      </div>
      <div className="flex items-center space-x-4 leading-5 sm:space-x-6">
        {headerNavLinks
          .filter((link) => link.href !== '/')
          .map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="hidden font-medium sm:block"
            >
              {link.title}
            </Link>
          ))}
        <ThemeSwitch /> 
        <MobileNav />
      </div>
    </header>
  );
}
