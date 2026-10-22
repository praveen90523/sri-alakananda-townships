"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import {
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  X,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";

/* ============================================================
   BlogSeoStudio / ui.tsx — small shared building blocks used by
   every SEO/AEO/GEO section below. Colors and radii intentionally
   match the existing AdminBlogs.tsx form (navy #0D1B4B accent,
   rounded-xl/2xl cards, gray-200 borders) so the new panel looks
   like part of the same admin, not a bolted-on tool.
   ============================================================ */

/** Collapsible section shell — item #18 asks for the create-post page
 *  to be organized into clear, collapsible sections. Open by default
 *  for the first couple of sections, collapsed for the rest, so the
 *  form isn't one enormous scroll for a non-technical admin. */
interface SectionProps {
  id: string;
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  why?: ReactNode;
  defaultOpen?: boolean;
  badge?: ReactNode;
  children: ReactNode;
}

export function Section({ id, icon: Icon, title, subtitle, why, defaultOpen = false, badge, children }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl border-2 border-gray-100 bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-3 px-4 sm:px-5 py-4 text-left hover:bg-gray-50 transition"
        aria-expanded={open}
        aria-controls={id}
      >
        {Icon && (
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-[#0D1B4B]/10 text-[#0D1B4B]">
            <Icon size={16} />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-gray-900">{title}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
        {badge}
        <ChevronDown
          size={16}
          className={`text-gray-400 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div id={id} className="px-4 sm:px-5 pb-5 pt-1 space-y-4 border-t border-gray-100">
          {why && (
            <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-100 px-3 py-2.5 mt-3">
              <Lightbulb size={14} className="text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-800 leading-relaxed"><strong>Why bother:</strong> {why}</p>
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  );
}

/** Label + optional required mark + optional help sentence, matching
 *  the `hint` pattern already used throughout AdminBlogs.tsx. */
interface FieldProps {
  label?: string;
  required?: boolean;
  help?: ReactNode;
  children: ReactNode;
}

export function Field({ label, required, help, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide">
          {label}{required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      {children}
      {help && <p className="text-[11px] text-gray-400 leading-relaxed">{help}</p>}
    </div>
  );
}

export const inputCls =
  "w-full px-3.5 py-2.5 bg-white border-2 border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:border-[#0D1B4B] focus:ring-4 focus:ring-[#0D1B4B]/10 outline-none transition";

/** Character counter that turns amber near the limit and red past it —
 *  used by SEO Title (60) and Meta Description (160). */
interface CharCounterProps {
  value?: string;
  min?: number;
  max?: number;
  idealNote?: string;
}

export function CharCounter({ value = "", min, max, idealNote }: CharCounterProps) {
  const len = value.length;
  const over = max && len > max;
  const under = min && len > 0 && len < min;
  const color = over ? "text-red-500" : under ? "text-amber-500" : "text-gray-400";
  return (
    <div className="flex items-center justify-between text-[11px]">
      <span className={`font-semibold ${color}`}>
        {len}{max ? `/${max}` : ""} characters
        {over && " — too long, will be truncated in search results"}
        {under && !over && idealNote ? ` — ${idealNote}` : ""}
      </span>
    </div>
  );
}

/** Generic add/remove tag input for array-valued fields (secondary
 *  keywords, long-tail keywords, topics, audiences, locations…).
 *  Deliberately separate from AdminBlogs.tsx's existing comma-string
 *  KeywordsInput: that field persists to the flat `keywords` DB
 *  column and stays untouched, while every new SEO field here lives
 *  in the seoData JSON object and is naturally an array. */
interface TagInputProps {
  value?: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
}

export function TagInput({ value = [], onChange, placeholder = "Type and press Enter…", suggestions = [] }: TagInputProps) {
  const [draft, setDraft] = useState("");
  const tags = Array.isArray(value) ? value : [];

  const add = (raw: string) => {
    const parts = raw.split(",").map((t) => t.trim()).filter(Boolean);
    if (!parts.length) return;
    onChange([...new Set([...tags, ...parts])]);
  };
  const remove = (idx: number) => onChange(tags.filter((_, i) => i !== idx));

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      if (draft.trim()) { add(draft); setDraft(""); }
    } else if (e.key === "Backspace" && !draft && tags.length) {
      remove(tags.length - 1);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 items-center px-3 py-2.5 bg-white border-2 border-gray-200 rounded-lg focus-within:border-[#0D1B4B] focus-within:ring-4 focus-within:ring-[#0D1B4B]/10 transition cursor-text min-h-[46px]">
        {tags.map((tag, idx) => (
          <span key={`${tag}-${idx}`} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
            style={{ background: "#F3EBE3", color: "#0D1B4B", border: "1px solid #D4B49A" }}>
            {tag}
            <button type="button" onClick={() => remove(idx)} className="ml-0.5 rounded-full hover:bg-[#0D1B4B]/20 p-0.5 transition" style={{ color: "#0D1B4B" }}>
              <X size={10} strokeWidth={2.5} />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => { if (draft.trim()) { add(draft); setDraft(""); } }}
          placeholder={tags.length === 0 ? placeholder : "Add more…"}
          className="flex-1 min-w-[140px] text-sm text-gray-900 placeholder-gray-400 outline-none bg-transparent py-0.5"
        />
      </div>
      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {suggestions.filter((s) => !tags.includes(s)).slice(0, 8).map((s) => (
            <button key={s} type="button" onClick={() => add(s)}
              className="text-[11px] px-2 py-1 rounded-full border border-dashed border-gray-300 text-gray-500 hover:border-[#0D1B4B] hover:text-[#0D1B4B] transition">
              + {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** ✓ / ⚠ / ✕ used throughout the content analyzer checklist. */
export type CheckStatus = "good" | "warn" | "missing";

export function StatusPill({ status, children }: { status: CheckStatus; children: ReactNode }) {
  const map: Record<CheckStatus, { icon: LucideIcon; cls: string }> = {
    good: { icon: CheckCircle2, cls: "text-green-700 bg-green-50 border-green-200" },
    warn: { icon: AlertTriangle, cls: "text-amber-700 bg-amber-50 border-amber-200" },
    missing: { icon: XCircle, cls: "text-red-600 bg-red-50 border-red-200" },
  };
  const { icon: Icon, cls } = map[status] || map.warn;
  return (
    <div className={`flex items-start gap-2 px-3 py-2 rounded-lg border text-xs font-medium ${cls}`}>
      <Icon size={14} className="shrink-0 mt-0.5" />
      <span>{children}</span>
    </div>
  );
}

/** 0–100 score bar with a label, used by the score dashboard. */
export function ScoreBar({ label, score }: { label: string; score: number }) {
  const s = Math.max(0, Math.min(100, Math.round(score)));
  const color = s >= 80 ? "#16a34a" : s >= 50 ? "#d97706" : "#dc2626";
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-bold text-gray-600">{label}</span>
        <span className="text-xs font-bold" style={{ color }}>{s}/100</span>
      </div>
      <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-300" style={{ width: `${s}%`, background: color }} />
      </div>
    </div>
  );
}

/** Small round-select group (used for robots meta, search intent,
 *  twitter card type — short enumerated choices). */
export type ChoiceOption = string | { value: string; label: string };

interface ChoiceGroupProps {
  options: readonly ChoiceOption[];
  value: string;
  onChange: (value: string) => void;
}

export function ChoiceGroup({ options, value, onChange }: ChoiceGroupProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const val = typeof opt === "string" ? opt : opt.value;
        const label = typeof opt === "string" ? opt : opt.label;
        const active = value === val;
        return (
          <button key={val} type="button" onClick={() => onChange(val)}
            className={`px-3 py-2 rounded-lg text-xs font-bold border-2 transition-all ${active ? "border-[#0D1B4B] bg-[#0D1B4B] text-white" : "border-gray-200 text-gray-600 hover:border-[#0D1B4B] hover:text-[#0D1B4B]"}`}>
            {label}
          </button>
        );
      })}
    </div>
  );
}
