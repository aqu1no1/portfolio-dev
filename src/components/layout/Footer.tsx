import Link from "next/link";
import { T } from "@/content/LanguageProvider";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1208px] flex-wrap justify-between gap-3 px-6 py-7 font-mono text-xs text-muted">
        <span>© {new Date().getFullYear()} Mauricio Aquino</span>
        <span className="flex flex-wrap gap-4">
          <Link href="/setup" className="text-muted hover:text-ink">
            <T k="mySetup" />
          </Link>
          <T k="builtWith" />
        </span>
      </div>
    </footer>
  );
}
