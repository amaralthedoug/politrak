'use client';

import { useState } from 'react';
import {
  Heart, ThumbsDown, Bookmark, Share2,
  CheckCircle, Receipt, FileText, MoreHorizontal,
} from 'lucide-react';

/* ═══════════════════════════════════════════
   FEED TABS
   ═══════════════════════════════════════════ */

function FeedTab({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`
        flex-1 py-4 text-[15px] relative
        transition-colors duration-[120ms]
        hover:bg-[rgba(0,0,0,0.03)] min-h-[44px]
        ${active ? 'font-bold text-[var(--text-primary)]' : 'font-medium text-[var(--text-secondary)]'}
      `}
    >
      {label}
      {active && (
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-[var(--brand-primary)]" />
      )}
    </button>
  );
}

/* ═══════════════════════════════════════════
   BADGE
   ═══════════════════════════════════════════ */

type BadgeVariant = 'voto' | 'gasto' | 'projeto' | 'success' | 'error' | 'default';

const BADGE_STYLES: Record<BadgeVariant, string> = {
  voto: 'bg-[var(--political-voto-bg)] text-[var(--political-voto-text)]',
  gasto: 'bg-[var(--political-gasto-bg)] text-[var(--political-gasto-text)]',
  projeto: 'bg-[var(--political-projeto-bg)] text-[var(--political-projeto-text)]',
  success: 'bg-[var(--success-bg)] text-[var(--success-text)]',
  error: 'bg-[var(--error-bg)] text-[var(--error-text)]',
  default: 'bg-[var(--gray-100)] text-[var(--text-secondary)]',
};

function Badge({ children, variant = 'default', dot }: { children: React.ReactNode; variant?: BadgeVariant; dot?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${BADGE_STYLES[variant]}`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/* ═══════════════════════════════════════════
   REACTION BUTTON
   ═══════════════════════════════════════════ */

function ReactionBtn({
  icon,
  count,
  hoverClass,
}: {
  icon: React.ReactNode;
  count: number;
  hoverClass: string;
}) {
  return (
    <button className={`
      inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full
      text-[var(--text-tertiary)] text-[13px]
      transition-colors duration-[120ms]
      ${hoverClass}
    `}>
      {icon}
      {count > 0 && <span>{count >= 1000 ? (count / 1000).toFixed(1) + 'K' : count}</span>}
    </button>
  );
}

/* ═══════════════════════════════════════════
   AVATAR
   ═══════════════════════════════════════════ */

const AVATAR_COLORS = ['#1D9BF0', '#A855F7', '#00BA7C', '#FF9800', '#F91880'];

function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  const hash = name.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const color = AVATAR_COLORS[hash % AVATAR_COLORS.length];
  const initials = name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div
      className="rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${color}dd, ${color})`,
        fontSize: size * 0.36,
      }}
    >
      {initials}
    </div>
  );
}

/* ═══════════════════════════════════════════
   POST CARD (CAIXA DE FATO)
   ═══════════════════════════════════════════ */

interface PostData {
  name: string;
  slug: string;
  party: string;
  uf: string;
  time: string;
  type: 'voto' | 'gasto' | 'projeto';
  title: string;
  summary: string;
  result?: string;
  votes?: { s: number; n: number; a: number };
  val?: string;
  valLabel?: string;
  valColor?: string;
  source: string;
  likes: number;
  dislikes: number;
}

const CATEGORY_CONFIG = {
  voto: { icon: CheckCircle, label: 'Votação', variant: 'voto' as BadgeVariant, color: 'var(--political-voto)' },
  gasto: { icon: Receipt, label: 'Gasto Público', variant: 'gasto' as BadgeVariant, color: 'var(--political-gasto)' },
  projeto: { icon: FileText, label: 'Projeto de Lei', variant: 'projeto' as BadgeVariant, color: 'var(--political-projeto)' },
};

function PostCard({ d }: { d: PostData }) {
  const cat = CATEGORY_CONFIG[d.type];
  const CatIcon = cat.icon;
  const total = d.votes ? d.votes.s + d.votes.n + d.votes.a : 0;

  return (
    <article className="px-4 py-3 border-b border-[var(--surface-divider)] hover:bg-[var(--surface-hover)] transition-colors duration-[100ms] cursor-pointer">
      <div className="flex gap-3">
        <Avatar name={d.name} size={40} />

        <div className="flex-1 min-w-0">
          {/* Meta line */}
          <div className="flex items-baseline gap-1 flex-wrap leading-snug">
            <span className="font-bold text-[15px] text-[var(--text-primary)]">{d.name}</span>
            <span className="text-[13px] text-[var(--text-secondary)]">@{d.slug}</span>
            <span className="text-[var(--text-placeholder)]">·</span>
            <span className="text-[13px] text-[var(--text-secondary)]">{d.party}–{d.uf}</span>
            <span className="text-[var(--text-placeholder)]">·</span>
            <span className="text-[13px] text-[var(--text-secondary)]">{d.time}</span>
          </div>

          {/* Title */}
          <p className="text-[15px] leading-relaxed text-[var(--text-primary)] mt-1.5 mb-2.5">{d.title}</p>

          {/* FactBox */}
          <div className="border border-[var(--surface-divider)] rounded-2xl overflow-hidden">
            {/* FactBox Header */}
            <div className="px-3.5 py-2.5 flex items-center gap-2 bg-[var(--gray-50)] border-b border-[var(--surface-divider)]">
              <span
                className="w-6 h-6 rounded-full inline-flex items-center justify-center"
                style={{ color: cat.color, backgroundColor: `color-mix(in srgb, ${cat.color} 12%, transparent)` }}
              >
                <CatIcon size={13} strokeWidth={2} />
              </span>
              <Badge variant={cat.variant}>{cat.label}</Badge>
              {d.result && (
                <Badge variant={d.result === 'Aprovado' ? 'success' : 'error'} dot>
                  {d.result}
                </Badge>
              )}
            </div>

            {/* FactBox Body */}
            <div className="px-3.5 py-3">
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{d.summary}</p>

              {/* Vote Bar */}
              {d.votes && total > 0 && (
                <div className="mt-3">
                  <div className="flex gap-4 text-xs font-semibold mb-1.5">
                    <span className="text-[var(--success-text)]">SIM {d.votes.s}</span>
                    <span className="text-[var(--error-text)]">NÃO {d.votes.n}</span>
                    <span className="text-[var(--text-tertiary)]">ABS {d.votes.a}</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden flex gap-0.5">
                    <div
                      className="rounded-full bg-gradient-to-r from-[var(--success)] to-emerald-400 transition-all duration-500"
                      style={{ width: `${(d.votes.s / total) * 100}%` }}
                    />
                    <div
                      className="rounded-full bg-gradient-to-r from-[var(--error)] to-pink-400 transition-all duration-500"
                      style={{ width: `${(d.votes.n / total) * 100}%` }}
                    />
                    <div className="flex-1 rounded-full bg-[var(--gray-100)]" />
                  </div>
                </div>
              )}

              {/* Value Display */}
              {d.val && (
                <div className="mt-3 px-3.5 py-2.5 rounded-xl bg-[var(--gray-50)] flex justify-between items-center">
                  <span className="text-[13px] text-[var(--text-secondary)]">{d.valLabel}</span>
                  <span
                    className="text-base font-bold tracking-tight"
                    style={{ color: d.valColor || 'var(--text-primary)' }}
                  >
                    {d.val}
                  </span>
                </div>
              )}
            </div>

            {/* Source */}
            <div className="px-3.5 pb-2.5 text-xs text-[var(--text-placeholder)]">
              Fonte: {d.source}
            </div>
          </div>

          {/* Reactions */}
          <div className="flex gap-0 mt-1.5 -ml-2.5">
            <ReactionBtn
              icon={<Heart size={17} strokeWidth={1.75} />}
              count={d.likes}
              hoverClass="hover:bg-[rgba(249,24,128,0.08)] hover:text-[var(--error)]"
            />
            <ReactionBtn
              icon={<ThumbsDown size={17} strokeWidth={1.75} />}
              count={d.dislikes}
              hoverClass="hover:bg-[rgba(29,155,240,0.08)] hover:text-[var(--brand-primary)]"
            />
            <ReactionBtn
              icon={<Bookmark size={17} strokeWidth={1.75} />}
              count={0}
              hoverClass="hover:bg-[rgba(29,155,240,0.08)] hover:text-[var(--brand-primary)]"
            />
            <ReactionBtn
              icon={<Share2 size={17} strokeWidth={1.75} />}
              count={0}
              hoverClass="hover:bg-[rgba(0,186,124,0.08)] hover:text-[var(--success)]"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ═══════════════════════════════════════════
   FEED PAGE
   ═══════════════════════════════════════════ */

const SAMPLE_POSTS: PostData[] = [
  {
    name: 'Nikolas Ferreira', slug: 'nikolas.ferreira', party: 'PL', uf: 'MG', time: '2h',
    type: 'voto',
    title: 'Votou SIM na PEC 65/2023 — Autonomia do Banco Central',
    summary: 'Deputado votou favoravelmente à PEC que transforma o Banco Central em empresa pública de natureza especial, conferindo autonomia financeira e orçamentária à instituição.',
    result: 'Aprovado', votes: { s: 344, n: 89, a: 12 },
    source: 'Câmara dos Deputados', likes: 1243, dislikes: 89,
  },
  {
    name: 'Tabata Amaral', slug: 'tabata.amaral', party: 'PSB', uf: 'SP', time: '5h',
    type: 'gasto',
    title: 'Registrou gasto de R$ 4.280,00 em divulgação de atividade parlamentar',
    summary: 'Despesa com cota parlamentar (CEAP) referente a serviços gráficos para divulgação de atividade em São Paulo.',
    val: 'R$ 4.280,00', valLabel: 'Valor da despesa', valColor: 'var(--political-gasto)',
    source: 'CEAP — Câmara dos Deputados', likes: 56, dislikes: 234,
  },
  {
    name: 'Guilherme Boulos', slug: 'guilherme.boulos', party: 'PSOL', uf: 'SP', time: '8h',
    type: 'projeto',
    title: 'Apresentou PL 4521/2025 — Regulamentação do Trabalho por Aplicativo',
    summary: 'Projeto estabelece direitos mínimos para motoristas e entregadores de plataformas digitais, incluindo remuneração mínima por hora e cobertura previdenciária obrigatória.',
    val: 'Tramitando', valLabel: 'Situação',
    source: 'Câmara dos Deputados', likes: 892, dislikes: 341,
  },
  {
    name: 'Erika Hilton', slug: 'erika.hilton', party: 'PSOL', uf: 'SP', time: '12h',
    type: 'voto',
    title: 'Votou NÃO na PEC 6/2025 — Redução da Maioridade Penal',
    summary: 'Deputada votou contrariamente à proposta que reduz a maioridade penal de 18 para 16 anos para crimes hediondos. A PEC foi rejeitada em plenário.',
    result: 'Rejeitado', votes: { s: 198, n: 267, a: 8 },
    source: 'Câmara dos Deputados', likes: 2100, dislikes: 450,
  },
];

export default function FeedPage() {
  const [activeTab, setActiveTab] = useState('tudo');

  return (
    <>
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-[var(--surface-page)]/85 backdrop-blur-[12px]">
        <div className="px-4 pt-3.5">
          <h1 className="text-xl font-extrabold tracking-[-0.02em]">Feed</h1>
        </div>
        <div className="flex border-b border-[var(--surface-divider)] mt-1">
          <FeedTab label="Tudo" active={activeTab === 'tudo'} onClick={() => setActiveTab('tudo')} />
          <FeedTab label="Seguindo" active={activeTab === 'seguindo'} onClick={() => setActiveTab('seguindo')} />
          <FeedTab label="Notícias" active={activeTab === 'noticias'} onClick={() => setActiveTab('noticias')} />
        </div>
      </div>

      {/* Posts */}
      {SAMPLE_POSTS.map((post, i) => (
        <PostCard key={i} d={post} />
      ))}

      {/* Loading spinner */}
      <div className="py-8 flex justify-center">
        <div className="w-7 h-7 border-[3px] border-[var(--gray-100)] border-t-[var(--brand-primary)] rounded-full animate-spin" />
      </div>
    </>
  );
}
