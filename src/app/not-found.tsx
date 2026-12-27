import Image from "next/image";
import Link from "next/link";
import { T } from "@/content/LanguageProvider";
import { Logo } from "@/components/layout/Logo";
import { BlackHole } from "@/components/ui/BlackHole";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { Debris } from "@/components/not-found/Debris";
import { RequestLine } from "@/components/not-found/RequestLine";

export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute animate-glow top-[300px] right-[12%] size-[440px] rounded-full bg-[radial-gradient(circle,rgba(30,90,200,0.45),transparent_65%)]"
      />
      <header className="relative mx-auto flex w-full max-w-[1288px] items-center justify-between px-6 py-5">
        <Logo cursor={false} />
        <RequestLine />
      </header>

      <main className="relative mx-auto flex w-full max-w-[1288px] grow flex-col items-center px-6 pt-10 pb-16 text-center">
        <h1 className="m-0 flex items-center justify-center text-[clamp(120px,16vw,220px)] leading-none font-black tracking-[-0.06em] text-ink">
          <span aria-hidden="true" className="pull pull-right">
            4
          </span>
          <span className="sr-only">404</span>
          <span className="relative -mx-[clamp(24px,4vw,64px)] w-[clamp(220px,30vw,420px)]">
            <Debris />
            <BlackHole animated />
          </span>
          <span aria-hidden="true" className="pull pull-left">
            4
          </span>
        </h1>

        <h2 className="enter d2 mt-10 mb-0 text-[clamp(28px,3.4vw,40px)] font-bold tracking-[-0.03em] text-ink">
          <T k="nfT" />{" "}
          <span className="bg-gradient-to-r from-[#93c5fd] to-[#475569] bg-clip-text text-transparent">
            <T k="nfT2" />
          </span>
        </h2>
        <p className="enter d3 mt-4 mb-0 max-w-[46ch] text-[16px] leading-[1.6] text-body">
          <T k="nfS" />
        </p>
        <p className="enter d3 mt-3 mb-0 text-sm text-faint">
          <T k="nfAlt" />
        </p>
        <div className="enter d4 mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="btn inline-flex min-h-[52px] items-center gap-2 rounded-full bg-accent-soft px-6 text-[15px] font-semibold text-black hover:text-black"
          >
            <ArrowLeftIcon />
            <T k="nfHome" />
          </Link>
          <Link
            href="/#projects"
            className="btn btn-ghost inline-flex min-h-[52px] items-center rounded-full border border-line-strong px-6 text-[15px] text-ink hover:text-ink"
          >
            <T k="nfProjects" />
          </Link>
        </div>

        <div className="enter d5 mt-10 flex w-full max-w-[452px] items-center gap-4 rounded-[18px] border border-line-strong bg-surface p-3 text-left">
          <div className="size-[86px] shrink-0 overflow-hidden rounded-xl border border-line-strong">
            <Image
              src="/images/chrollo.jpg"
              alt="Chrollo Lucilfer, Hunter x Hunter"
              width={344}
              height={344}
              sizes="86px"
              className="chrollo size-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-accent">
              <T k="nfEggLabel" />
            </span>
            <span className="text-sm leading-[1.6] text-text">
              <T k="nfEgg" />
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
