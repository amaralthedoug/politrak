"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Search,
  Bell,
  Bookmark,
  User,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Avatar } from "@/components/ui/avatar";

const NAV_ITEMS = [
  { href: "/feed", label: "Feed", icon: Home },
  { href: "/explorar", label: "Explorar", icon: Search },
  { href: "/notificacoes", label: "Notificações", icon: Bell },
  { href: "/salvos", label: "Salvos", icon: Bookmark },
  { href: "/conta", label: "Conta", icon: User },
] as const;

export function Sidebar(): React.ReactElement {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 bottom-0 z-20 flex w-[275px] flex-col overflow-y-auto border-r border-[var(--surface-divider)] bg-white p-2 dark:bg-[var(--surface-page)]">
      {/* Logo */}
      <div className="px-3.5 py-3 pb-6">
        <Link href="/feed" className="cursor-pointer">
          <span className="text-[26px] font-extrabold tracking-tighter text-brand">
            Politrack
          </span>
        </Link>
      </div>

      {/* Nav items */}
      <div className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex w-fit items-center gap-5 rounded-full px-3.5 py-3 transition-colors duration-150",
                "cursor-pointer hover:bg-black/5 dark:hover:bg-white/5",
                "text-xl leading-none text-text-primary",
                isActive ? "font-bold" : "font-normal"
              )}
            >
              <span
                className={cn(
                  "flex",
                  isActive ? "text-brand" : "text-text-primary"
                )}
              >
                <Icon
                  size={26}
                  strokeWidth={1.75}
                  fill={isActive && item.icon === Home ? "currentColor" : "none"}
                />
              </span>
              <span className="tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* User card at bottom */}
      <div className="mt-auto">
        <div className="flex cursor-pointer items-center gap-3 rounded-full px-3.5 py-3 transition-colors duration-150 hover:bg-black/[0.04] dark:hover:bg-white/[0.04]">
          <Avatar name="Doug Santos" size="md" />
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-bold text-text-primary">
              Doug Santos
            </div>
            <div className="text-sm text-text-tertiary">@doug.santos</div>
          </div>
          <MoreHorizontal
            size={18}
            strokeWidth={1.75}
            className="text-text-primary"
          />
        </div>
      </div>
    </nav>
  );
}
