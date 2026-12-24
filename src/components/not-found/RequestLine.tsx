"use client";

import { usePathname } from "next/navigation";

export function RequestLine() {
  const pathname = usePathname();
  return (
    <span className="max-w-[60vw] truncate font-mono text-xs text-faint">
      GET {pathname || "/"} → 404
    </span>
  );
}
