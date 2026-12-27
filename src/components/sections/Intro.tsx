import Image from "next/image";
import type { ReactNode } from "react";
import { T } from "@/content/LanguageProvider";
import { profile } from "@/data/profile";
import { ArrowDownIcon, ArrowRightIcon } from "@/components/ui/icons";

const prompt = (
  <span className="text-live">
    ➜ <span className="text-accent">~</span>
  </span>
);

type TokenProps = {
  children: ReactNode;
};

function Str({ children }: TokenProps) {
  return <span className="text-[#f1e05a]">&quot;{children}&quot;</span>;
}

function Key({ children }: TokenProps) {
  return <span className="text-[#c084fc]">&quot;{children}&quot;</span>;
}

export function Intro() {
  const [first, last] = profile.name.split(" ");
  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden border-b border-line-strong">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[120px] right-[2%] size-[620px] rounded-full bg-[radial-gradient(circle,rgba(88,166,255,0.16),transparent_62%)]"
      />

      <div className="relative mx-auto grid max-w-[1208px] grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-center gap-14 px-6 pt-[clamp(64px,9vw,120px)] pb-[clamp(56px,7vw,96px)]">
        <div className="flex flex-col gap-6">
          <span className="enter d1 font-mono text-[15px] text-accent">
            <T k="hi" />
          </span>
          <h1 className="m-0 flex flex-col text-[clamp(56px,6.6vw,88px)] leading-[1.02] font-bold tracking-[-0.045em] text-ink">
            <span className="inline-block overflow-hidden pb-[0.06em]">
              <span className="rise inline-block [animation-delay:.15s]">{first}</span>
            </span>
            <span className="inline-block overflow-hidden pb-[0.06em]">
              <span className="rise inline-block [animation-delay:.3s]">
                {last}
                <span className="text-accent">.</span>
              </span>
            </span>
          </h1>
          <p className="enter d3 m-0 max-w-[30ch] text-[clamp(19px,2vw,22px)] leading-normal text-body">
            <T k="leadA" />{" "}
            <span className="font-medium text-ink">
              <T k="leadB" />
            </span>
          </p>
          <p className="enter d4 m-0 max-w-[60ch] text-[15px] leading-[1.8] text-muted">
            <T k="story" />
          </p>
          <div className="enter d5 flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="btn btn-primary inline-flex min-h-[52px] items-center gap-3 rounded-xl bg-accent px-6 text-[15px] font-semibold text-black hover:text-black"
            >
              <T k="btnWork" />
              <ArrowRightIcon />
            </a>
            <a
              href="#contact"
              className="btn btn-ghost inline-flex min-h-[52px] items-center rounded-xl border border-line-strong px-6 text-[15px] font-medium text-text"
            >
              <T k="btnTouch" />
            </a>
          </div>
        </div>

        <div className="enter d3 overflow-hidden rounded-2xl border border-line-strong bg-terminal shadow-[0_40px_120px_-40px_rgba(88,166,255,0.35)]">
          <div className="relative flex items-center gap-2 border-b border-line-strong bg-surface px-4 py-3.5">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
            <span className="absolute inset-x-0 text-center font-mono text-xs text-faint">mauricio@aquino.dev: ~</span>
          </div>
          <div className="flex flex-col gap-4 overflow-x-auto p-[22px] font-mono text-[13.5px] leading-[1.75] text-text">
            <span>
              {prompt} whoami
            </span>
            <div className="flex items-center gap-5">
              <div className="relative flex size-[120px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line-strong bg-surface text-[10px] text-faint">
                {profile.photo ? (
                  <Image src={profile.photo} alt={profile.name} fill sizes="120px" priority unoptimized className="object-cover" />
                ) : (
                  <T k="photoPh" />
                )}
              </div>
              <div className="flex flex-col">
                <span className="text-[17px] font-semibold text-ink">{profile.name}</span>
                <span className="text-muted">
                  <T k="termRole" />
                </span>
              </div>
            </div>
            <span>
              {prompt} cat about.json
            </span>
            <pre className="m-0 font-mono whitespace-pre text-text">
              {"{\n  "}
              <Key>from</Key>: <Str>São Bernardo do Campo, SP</Str>
              {",\n  "}
              <Key>now</Key>: <Str>Cornélio Procópio, PR</Str>
              {",\n  "}
              <Key>studying</Key>: <Str><T k="termStudying" /></Str>
              {",\n  "}
              <Key>semester</Key>: <span className="text-[#4ade80]">7</span>
              {",\n  "}
              <Key>work</Key>: [<Str>G4tech</Str>, <Str>Unect Jr.</Str>]
              {",\n  "}
              <Key>stack</Key>: [<Str>TypeScript</Str>, <Str>React</Str>, <Str>NestJS</Str>]
              {",\n  "}
              <Key>languages</Key>: [<span className="text-[#f1e05a]"><T k="termLanguages" /></span>]
              {"\n}"}
            </pre>
            <span className="flex items-center gap-2">
              {prompt}
              <span aria-hidden="true" className="animate-blink inline-block h-[18px] w-[2px] bg-accent" />
            </span>
          </div>
        </div>
      </div>

      <a href="#unect" className="animate-bounce-soft relative flex items-center justify-center gap-2 pb-8 font-mono text-xs text-faint">
        <T k="scroll" />
        <ArrowDownIcon />
      </a>
    </section>
  );
}
