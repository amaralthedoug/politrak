"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";

export function TopBar(): React.ReactElement {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 flex h-[53px] items-center justify-between border-b border-[var(--surface-divider)] bg-white/85 px-4 backdrop-blur-[12px] lg:hidden dark:bg-[rgba(0,0,0,0.85)]">
      <Link href="/feed" className="cursor-pointer">
        <span className="text-xl font-extrabold tracking-tighter text-brand">
          Politrack
        </span>
      </Link>
      <Avatar name="Doug Santos" size="sm" />
    </header>
  );
}
