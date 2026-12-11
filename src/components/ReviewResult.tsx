"use client";

import type { ReviewResult as ReviewResultType } from "@/lib/types";
import { useEffect, useRef, useState } from "react";
import ScoreChart from "./ScoreChart";
import ScoreRing from "./ScoreRing";

function verdict(score: number) {
    if (score >= 75)
        return {
            label: "Strong match",
            style: "bg-emerald-100 text-emerald-800",
        };
    if (score >= 50)
        return { label: "Partial match", style: "bg-amber-100 text-amber-900" };
    return { label: "Weak match", style: "bg-red-100 text-red-800" };
}

function Card({
    title,
    children,
    className = "",
}: {
    title: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section
            className={`rounded-2xl border border-stone-200 bg-white p-6 shadow-sm ${className}`}
        >
            <h3 className="mb-4 font-semibold">{title}</h3>
            {children}
        </section>
    );
}

function BulletList({
    items,
    icon,
}: {
    items: string[];
    icon: "check" | "arrow";
}) {
    if (items.length === 0)
        return <p className="text-sm text-stone-500">Nothing to show.</p>;
    return (
        <ul className="flex flex-col gap-3 text-sm text-stone-700">
            {items.map((item, i) => (
                <li key={i} className="flex gap-3">
                    <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                            icon === "check"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-teal-100 text-teal-800"
                        }`}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            className="h-3 w-3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            {icon === "check" ? (
                                <path d="m5 12 5 5 9-10" />
                            ) : (
                                <path d="M5 12h14m-6-6 6 6-6 6" />
                            )}
                        </svg>
                    </span>
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

export default function ReviewResult({ result }: { result: ReviewResultType }) {
    const topRef = useRef<HTMLDivElement>(null);
    const [copied, setCopied] = useState("");

    // bring the new result into view
    useEffect(() => {
        topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, []);

    async function copyKeyword(keyword: string) {
        try {
            await navigator.clipboard.writeText(keyword);
            setCopied(keyword);
            setTimeout(() => setCopied(""), 1500);
        } catch {
            // clipboard not available (for example on http): ignore
        }
    }

    const v = verdict(result.score);

    return (
        <div ref={topRef} className="flex scroll-mt-6 flex-col gap-5">
            <section className="animate-fade-up flex flex-col items-center gap-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:flex-row">
                <ScoreRing score={result.score} />
                <div className="text-center sm:text-left">
                    <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${v.style}`}
                    >
                        {v.label}
                    </span>
                    <h2 className="mt-2 text-xl font-semibold">
                        Your match score
                    </h2>
                    <p className="mt-1.5 text-stone-700">{result.summary}</p>
                </div>
            </section>

            <Card
                title="Score by area"
                className="animate-fade-up [animation-delay:100ms]"
            >
                <ScoreChart scores={result.categoryScores} />
            </Card>

            <Card
                title="Keywords from the job description"
                className="animate-fade-up [animation-delay:200ms]"
            >
                <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                        <p className="mb-2 text-sm font-medium text-emerald-800">
                            In your resume ({result.matchedKeywords.length})
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {result.matchedKeywords.length === 0 && (
                                <span className="text-sm text-stone-500">
                                    None found.
                                </span>
                            )}
                            {result.matchedKeywords.map((k) => (
                                <span
                                    key={k}
                                    className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm text-emerald-900"
                                >
                                    {k}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <p className="mb-2 text-sm font-medium text-amber-900">
                            Missing ({result.missingKeywords.length}){" "}
                            <span className="font-normal text-stone-500">
                                · click to copy
                            </span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {result.missingKeywords.length === 0 && (
                                <span className="text-sm text-stone-500">
                                    Nothing missing.
                                </span>
                            )}
                            {result.missingKeywords.map((k) => (
                                <button
                                    key={k}
                                    type="button"
                                    onClick={() => copyKeyword(k)}
                                    className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-sm text-amber-950 transition hover:border-amber-400 hover:bg-amber-100 active:scale-95"
                                >
                                    {copied === k ? "Copied!" : k}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </Card>

            <div className="grid gap-5 sm:grid-cols-2">
                <Card
                    title="Strengths"
                    className="animate-fade-up [animation-delay:300ms]"
                >
                    <BulletList items={result.strengths} icon="check" />
                </Card>
                <Card
                    title="What to improve"
                    className="animate-fade-up [animation-delay:400ms]"
                >
                    <BulletList items={result.improvements} icon="arrow" />
                </Card>
            </div>
        </div>
    );
}
