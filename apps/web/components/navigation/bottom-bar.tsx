"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Search,
  Bell,
  Bookmark,
  User,
} from "lucide-react";
import { cn } from "@/components/ui/utils";

const NAV_ITEMS = [
  { href: "/feed", label: "Feed", icon: Home },
  { href: "/explorar", label: "Explorar", icon: Search },
  { href: "/notificacoes", label: "Notificações", icon: Bell },
  { href: "/salvos", label: "Salvos", icon: Bookmark },
  { href: "/conta", label: "Conta", icon: User },
] as const;

export function BottomBar(): React.ReactElement {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 flex h-[53px] items-center justify-around border-t border-[var(--surface-divider)] bg-white/85 backdrop-blur-[12px] lg:hidden dark:bg-[rgba(0,0,0,0.85)]">
      {NAV_ITEMS.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full p-2 transition-colors duration-150",
              "hover:bg-black/5 dark:hover:bg-white/5",
              isActive ? "text-brand" : "text-text-secondary"
            )}
            aria-label={item.label}
          >
            <Icon
              size={24}
              strokeWidth={isActive ? 2.25 : 1.75}
              fill={isActive && item.icon === Home ? "currentColor" : "none"}
            />
          </Link>
        );
      })}
    </nav>
  );
}
