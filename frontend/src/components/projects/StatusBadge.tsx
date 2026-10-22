/* ============================================================
   STATUS BADGE — the lifecycle stamp on a project card.
   Each stage reads differently: selling is the loud one, upcoming
   is the quiet gold outline, delivered is a calm neutral.
   ============================================================ */
import type { ProjectCategory } from "../../types/project";

interface Tone {
    wrap: string;
    dot: string;
    pulse?: boolean;
}

const TONES: Record<ProjectCategory, Tone> = {
    ongoing: {
        wrap: "bg-brand-navy text-white ring-1 ring-white/20",
        dot: "bg-brand-gold-soft",
        pulse: true,
    },
    upcoming: {
        wrap: "bg-white/95 text-brand-navy ring-1 ring-brand-gold/50",
        dot: "bg-brand-gold",
    },
    completed: {
        wrap: "bg-brand-canvas/95 text-brand-muted ring-1 ring-brand-border",
        dot: "bg-brand-muted/60",
    },
};

interface StatusBadgeProps {
    category: ProjectCategory;
    label: string;
    className?: string;
}

const StatusBadge = ({ category, label, className = "" }: StatusBadgeProps) => {
    const tone = TONES[category] ?? TONES.completed;

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm ${tone.wrap} ${className}`}
        >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                {tone.pulse && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold-soft opacity-70 motion-reduce:hidden" />
                )}
                <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${tone.dot}`} />
            </span>
            {label}
        </span>
    );
};

export default StatusBadge;
