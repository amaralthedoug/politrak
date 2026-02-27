"use client";

import { Heart, ThumbsDown, Bookmark, Share } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { FactBox } from "./fact-box";

function ReactionButton({
  icon,
  count,
  hoverBg,
  hoverFg,
}: {
  icon: React.ReactNode;
  count?: number;
  hoverBg?: string;
  hoverFg?: string;
}) {
  return (
    <button
      className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border-none bg-transparent px-2.5 py-1.5 text-sm leading-none text-text-tertiary transition-all duration-150"
      style={
        {
          "--rx-hover-bg": hoverBg || "rgba(29,155,240,0.08)",
          "--rx-hover-fg": hoverFg || "var(--brand)",
        } as React.CSSProperties
      }
    >
      <span className="flex group-hover:text-[var(--rx-hover-fg)]">{icon}</span>
      {count !== undefined && count > 0 && (
        <span className="group-hover:text-[var(--rx-hover-fg)]">
          {count >= 1000
            ? (count / 1000).toFixed(1) + "K"
            : count}
        </span>
      )}
      <style>{`
        .group:hover {
          background-color: var(--rx-hover-bg) !important;
        }
      `}</style>
    </button>
  );
}

export interface PostData {
  name: string;
  slug: string;
  party: string;
  uf: string;
  time: string;
  type: "voto" | "gasto" | "projeto";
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

export function PostCard({ d }: { d: PostData }): React.ReactElement {
  return (
    <article className="cursor-pointer border-b border-[var(--surface-divider)] px-4 py-3 transition-colors duration-100 hover:bg-[rgba(0,0,0,0.015)]">
      <div className="flex gap-3">
        <Avatar name={d.name} size="md" />
        <div className="min-w-0 flex-1">
          {/* Meta row */}
          <div className="flex flex-wrap items-baseline gap-1 leading-tight">
            <span className="text-[15px] font-bold text-text-primary">
              {d.name}
            </span>
            <span className="text-sm text-text-tertiary">
              @{d.slug}
            </span>
            <span className="text-sm text-text-placeholder">·</span>
            <span className="text-sm text-text-tertiary">
              {d.party}–{d.uf}
            </span>
            <span className="text-sm text-text-placeholder">·</span>
            <span className="text-sm text-text-tertiary">{d.time}</span>
          </div>

          {/* Title */}
          <p className="my-1.5 text-[15px] leading-normal text-text-primary">
            {d.title}
          </p>

          {/* FactBox */}
          <FactBox
            type={d.type}
            summary={d.summary}
            result={d.result}
            votes={
              d.votes
                ? { sim: d.votes.s, nao: d.votes.n, abs: d.votes.a }
                : undefined
            }
            valueDisplay={
              d.val
                ? {
                    label: d.valLabel || "",
                    value: d.val,
                    color: d.valColor,
                  }
                : undefined
            }
            source={d.source}
          />

          {/* Reaction buttons */}
          <div className="-ml-2.5 mt-1.5 flex gap-0">
            <ReactionButton
              icon={<Heart size={17} strokeWidth={1.75} />}
              count={d.likes}
              hoverBg="rgba(249,24,128,0.08)"
              hoverFg="#F91880"
            />
            <ReactionButton
              icon={<ThumbsDown size={17} strokeWidth={1.75} />}
              count={d.dislikes}
              hoverBg="rgba(29,155,240,0.08)"
              hoverFg="#1D9BF0"
            />
            <ReactionButton
              icon={<Bookmark size={17} strokeWidth={1.75} />}
            />
            <ReactionButton
              icon={<Share size={17} strokeWidth={1.75} />}
              hoverBg="rgba(0,186,124,0.08)"
              hoverFg="#00BA7C"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
