import type { CSSProperties } from "react";

// Circular gauge for the overall score. The ring draws itself with a CSS animation.
export default function ScoreRing({
    score,
    size = 148,
}: {
    score: number;
    size?: number;
}) {
    const value = Math.min(100, Math.max(0, Math.round(score)));
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - value / 100);
    const color =
        value >= 75
            ? "stroke-emerald-600"
            : value >= 50
              ? "stroke-amber-500"
              : "stroke-red-500";

    return (
        <div
            className="relative shrink-0"
            style={{ width: size, height: size }}
        >
            <svg
                viewBox="0 0 120 120"
                className="-rotate-90"
                role="img"
                aria-label={`Match score ${value} out of 100`}
            >
                <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    strokeWidth="10"
                    className="stroke-stone-200"
                />
                <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    strokeWidth="10"
                    strokeLinecap="round"
                    className={`animate-ring ${color}`}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{ "--ring-circ": circumference } as CSSProperties}
                />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
                <div className="text-center leading-none">
                    <p className="text-4xl font-semibold tabular-nums">
                        {value}
                    </p>
                    <p className="mt-1 text-xs text-stone-500">out of 100</p>
                </div>
            </div>
        </div>
    );
}
