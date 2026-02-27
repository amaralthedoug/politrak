'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Bell, Bookmark, User, MoreHorizontal } from 'lucide-react';

/* ═══════════════════════════════════════════
   SIDEBAR
   ═══════════════════════════════════════════ */

const NAV_ITEMS = [
  { href: '/feed', label: 'Feed', icon: Home },
  { href: '/explorar', label: 'Explorar', icon: Search },
  { href: '/notificacoes', label: 'Notificações', icon: Bell },
  { href: '/salvos', label: 'Salvos', icon: Bookmark },
  { href: '/conta', label: 'Conta', icon: User },
];

function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 bottom-0 w-[275px] border-r border-[var(--surface-divider)] bg-[var(--surface-page)] flex flex-col px-3 py-2 overflow-y-auto z-20 hidden lg:flex">
      {/* Logo */}
      <div className="px-3 pt-3 pb-6">
        <Link href="/feed" className="text-[26px] font-extrabold text-[var(--brand-primary)] tracking-[-0.04em] no-underline">
          Politrack
        </Link>
      </div>

      {/* Nav Items */}
      <div className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname?.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              className={`
                flex items-center gap-5 px-3 py-3 rounded-full
                transition-colors duration-[120ms] no-underline
                hover:bg-[var(--surface-active)] min-h-[44px] w-fit
                ${active ? 'font-bold' : 'font-normal'}
                text-[var(--text-primary)]
              `}
            >
              <Icon
                size={26}
                strokeWidth={1.75}
                className={active ? 'text-[var(--brand-primary)]' : 'text-[var(--text-primary)]'}
              />
              <span className="text-xl leading-none tracking-[-0.01em]">{label}</span>
            </Link>
          );
        })}
      </div>

      {/* User Card */}
      <div className="mt-auto">
        <div className="flex items-center gap-3 px-3 py-3 rounded-full hover:bg-[var(--surface-active)] transition-colors duration-[120ms] cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--brand-primary)] to-[#1A8CD8] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            DS
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-[15px] text-[var(--text-primary)] truncate">Doug Santos</div>
            <div className="text-[13px] text-[var(--text-secondary)]">@doug.santos</div>
          </div>
          <MoreHorizontal size={18} className="text-[var(--text-primary)] flex-shrink-0" />
        </div>
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════
   ASIDE (RIGHT COLUMN)
   ═══════════════════════════════════════════ */

function SearchPill() {
  return (
    <div className="flex items-center gap-3 bg-[var(--gray-50)] rounded-full px-4 py-3 mt-2 mb-5 focus-within:bg-[var(--surface-page)] focus-within:ring-2 focus-within:ring-[var(--brand-primary)] transition-all duration-200">
      <Search size={20} strokeWidth={1.75} className="text-[var(--text-placeholder)] flex-shrink-0" />
      <input
        type="text"
        placeholder="Buscar parlamentares, partidos..."
        className="flex-1 bg-transparent border-none outline-none text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)]"
      />
    </div>
  );
}

function TrendItem({ rank, topic, count }: { rank: string; topic: string; count: string }) {
  return (
    <div className="px-4 py-3 hover:bg-[rgba(0,0,0,0.03)] transition-colors duration-[100ms] cursor-pointer">
      <div className="text-[13px] text-[var(--text-secondary)]">{rank} · Congresso Nacional</div>
      <div className="text-[15px] font-bold text-[var(--text-primary)] leading-snug mt-0.5">{topic}</div>
      <div className="text-[13px] text-[var(--text-secondary)] mt-0.5">{count} publicações</div>
    </div>
  );
}

function FollowItem({ name, initials, party, uf, role, color }: { name: string; initials: string; party: string; uf: string; role: string; color: string }) {
  return (
    <div className="px-4 py-3 flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${color}dd, ${color})` }}
      >
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-bold text-[15px] text-[var(--text-primary)] truncate">{name}</div>
        <div className="text-[13px] text-[var(--text-secondary)]">{party} · {uf} · {role}</div>
      </div>
      <button className="px-5 py-2 rounded-full bg-[var(--text-primary)] text-[var(--text-inverse)] text-sm font-bold hover:opacity-80 transition-opacity duration-[120ms] whitespace-nowrap min-h-[36px]">
        Seguir
      </button>
    </div>
  );
}

function AsideBar() {
  return (
    <aside className="fixed right-0 top-0 bottom-0 w-[350px] px-6 py-2 overflow-y-auto bg-[var(--surface-page)] z-20 hidden lg:block">
      <SearchPill />

      {/* Tendências */}
      <div className="rounded-2xl border border-[var(--surface-divider)] overflow-hidden mb-4">
        <div className="px-4 py-3">
          <h2 className="text-xl font-extrabold tracking-[-0.02em]">Tendências</h2>
        </div>
        <TrendItem rank="1" topic="PEC 65/2023 — Autonomia do BC" count="2.847" />
        <TrendItem rank="2" topic="Reforma Tributária — Regulamentação" count="1.523" />
        <TrendItem rank="3" topic="Cota Parlamentar — Gastos Nov/2025" count="986" />
        <TrendItem rank="4" topic="Marco da IA — Votação em Plenário" count="741" />
        <TrendItem rank="5" topic="CPMI das Bets — Relatório Final" count="634" />
        <div className="px-4 py-3">
          <Link href="/explorar" className="text-[var(--brand-primary)] text-[15px] font-medium no-underline hover:underline">
            Ver todas as 50 tendências
          </Link>
        </div>
      </div>

      {/* Quem seguir */}
      <div className="rounded-2xl border border-[var(--surface-divider)] overflow-hidden mb-4">
        <div className="px-4 py-3">
          <h2 className="text-xl font-extrabold tracking-[-0.02em]">Quem seguir</h2>
        </div>
        <FollowItem name="Marcel van Hattem" initials="MV" party="NOVO" uf="RS" role="Deputado" color="#FF9800" />
        <FollowItem name="Simone Tebet" initials="ST" party="MDB" uf="MS" role="Senadora" color="#A855F7" />
        <FollowItem name="Randolfe Rodrigues" initials="RR" party="PT" uf="AP" role="Senador" color="#F91880" />
        <div className="px-4 py-3">
          <Link href="/explorar" className="text-[var(--brand-primary)] text-[15px] font-medium no-underline hover:underline">
            Ver mais sugestões
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="px-1 py-4 text-xs text-[var(--text-placeholder)] leading-relaxed">
        Termos · Privacidade · Sobre · Acessibilidade<br />
        © 2026 Politrack
      </div>
    </aside>
  );
}

/* ═══════════════════════════════════════════
   MOBILE BARS
   ═══════════════════════════════════════════ */

function MobileTopBar() {
  return (
    <div className="fixed top-0 left-0 right-0 h-[53px] bg-[var(--surface-page)] border-b border-[var(--surface-divider)] flex items-center justify-between px-4 z-30 lg:hidden">
      <span className="text-xl font-extrabold text-[var(--brand-primary)] tracking-[-0.03em]">Politrack</span>
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--brand-primary)] to-[#1A8CD8] flex items-center justify-center text-white text-xs font-bold">
        DS
      </div>
    </div>
  );
}

function MobileBottomBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[53px] bg-[var(--surface-page)] border-t border-[var(--surface-divider)] flex items-center justify-around z-30 lg:hidden">
      {NAV_ITEMS.map(({ href, icon: Icon }) => {
        const active = pathname === href || pathname?.startsWith(href + '/');
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center justify-center w-12 h-12 rounded-full ${active ? 'text-[var(--brand-primary)]' : 'text-[var(--text-primary)]'}`}
          >
            <Icon size={24} strokeWidth={1.75} />
          </Link>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN LAYOUT
   ═══════════════════════════════════════════ */

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--surface-page)]">
      {/* Desktop */}
      <Sidebar />
      <AsideBar />

      {/* Mobile */}
      <MobileTopBar />
      <MobileBottomBar />

      {/* Center content */}
      <main className="
        min-h-screen
        lg:ml-[275px] lg:mr-[350px]
        lg:border-r lg:border-[var(--surface-divider)]
        pt-[53px] lg:pt-0
        pb-[53px] lg:pb-0
      ">
        {children}
      </main>
    </div>
  );
}
