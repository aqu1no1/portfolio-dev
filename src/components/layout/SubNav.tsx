import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

type SubNavProps = {
  back: ReactNode;
};

export function SubNav({ back }: SubNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-black/80 backdrop-blur-md">
      <nav className="mx-auto flex min-h-[60px] max-w-[1048px] items-center justify-between gap-4 px-6">
        <Logo />
        <div className="flex items-center gap-5">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-body hover:text-ink">
            <ArrowLeftIcon />
            {back}
          </Link>
          <span aria-hidden="true" className="h-5 w-px bg-line-strong" />
          <LanguageSwitcher />
        </div>
      </nav>
    </header>
  );
}
