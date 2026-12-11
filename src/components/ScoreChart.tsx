import type { CategoryScore } from "@/lib/types";

function barColor(score: number) {
    if (score >= 75) return "bg-emerald-600";
    if (score >= 50) return "bg-amber-500";
    return "bg-red-500";
}

// Horizontal bar chart made of plain divs. Each bar grows in with a CSS animation.
export default function ScoreChart({ scores }: { scores: CategoryScore[] }) {
    return (
        <ul className="flex flex-col gap-1">
            {scores.map(({ category, score }, index) => {
                const value = Math.min(100, Math.max(0, Math.round(score)));
                return (
                    <li
                        key={category}
                        title={`${category}: ${value}/100`}
                        className="grid grid-cols-[7.5rem_1fr_2rem] items-center gap-3 rounded-lg px-2 py-2 text-sm transition hover:bg-stone-100 sm:grid-cols-[9.5rem_1fr_2.25rem]"
                    >
                        <span className="text-stone-700">{category}</span>
                        <div
                            className="h-3 overflow-hidden rounded-full bg-stone-200"
                            role="progressbar"
                            aria-label={category}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={value}
                        >
                            <div
                                className={`animate-grow-x h-full rounded-full ${barColor(value)}`}
                                style={{
                                    width: `${value}%`,
                                    animationDelay: `${index * 90}ms`,
                                }}
                            />
                        </div>
                        <span className="text-right font-semibold tabular-nums">
                            {value}
                        </span>
                    </li>
                );
            })}
        </ul>
    );
}
