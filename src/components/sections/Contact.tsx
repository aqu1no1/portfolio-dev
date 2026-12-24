import { T } from "@/content/LanguageProvider";
import { profile } from "@/data/profile";
import { BlackHole } from "@/components/ui/BlackHole";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";

const pill =
  "btn btn-ghost inline-flex min-h-11 items-center rounded-full border border-line-strong px-[18px] text-[13px] text-text";

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-line pt-28 pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden">
        <div className="absolute top-[420px] right-[max(-12%,-120px)] size-[560px] rounded-full bg-[radial-gradient(circle,rgba(56,120,210,0.28),transparent_65%)] xl:right-[calc(50vw-650px)]" />
      </div>
      <Reveal className="relative flex flex-col items-center gap-6 text-center">
        <BlackHole width={600} className="sm:mb-[-20px]" />
        <h2 className="m-0 text-[clamp(40px,5.6vw,72px)] leading-[1.04] font-bold tracking-[-0.045em] text-ink">
          <T k="ctA" />
          <br />
          <span className="text-accent">
            <T k="ctB" />
          </span>
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="border-b border-accent pb-1 font-mono text-[clamp(15px,1.7vw,20px)] break-all text-text hover:text-ink"
        >
          {profile.email}
        </a>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={profile.linkedin} target="_blank" rel="noopener" className={pill}>
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener" className={pill}>
            GitHub
          </a>
          {profile.resume ? (
            <a href={profile.resume} target="_blank" rel="noopener" className={pill}>
              <T k="resume" />
            </a>
          ) : (
            <span aria-disabled="true" className={`${pill} cursor-not-allowed opacity-60`}>
              <T k="resume" /> [<T k="soon" />]
            </span>
          )}
        </div>
        <ContactForm />
      </Reveal>
    </section>
  );
}
