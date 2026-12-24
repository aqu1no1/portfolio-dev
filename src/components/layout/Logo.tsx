import Link from "next/link";

type LogoProps = {
  href?: string;
  cursor?: boolean;
};

export function Logo({ href = "/", cursor = true }: LogoProps) {
  return (
    <Link href={href} className="inline-flex items-center font-mono text-[16px] text-ink hover:text-ink">
      aquino<span className="text-accent">.dev</span>
      {cursor && <span aria-hidden="true" className="animate-blink ml-px inline-block h-[16px] w-[8px] bg-accent" />}
    </Link>
  );
}
