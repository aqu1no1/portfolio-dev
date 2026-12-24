"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type Props = Omit<HTMLMotionProps<"div">, "ref"> & { as?: "div" | "li"; delay?: number };

export function Reveal({ as = "div", delay = 0, ...props }: Props) {
  const reduce = useReducedMotion();
  const animation = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: reduce ? { duration: 0 } : { duration: 0.9, ease: [0.2, 0.7, 0.2, 1] as const, delay },
  };
  if (as === "li") return <motion.li {...animation} {...(props as Omit<HTMLMotionProps<"li">, "ref">)} />;
  return <motion.div {...animation} {...props} />;
}
