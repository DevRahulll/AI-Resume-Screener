"use client";

import { useReviewStore } from "@/store/store";

function List({ title, items }: { title: string; items: string[] }) {
    return (
        <section className="rounded-xl border border-zinc-200 bg-white p-5">
            <h3 className="mb-2 font-semibold">{title}</h3>
            <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700">
                {items.map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </ul>
        </section>
    );
}

export default function ReviewResult() {
    const result = useReviewStore((state) => state.result);
    if (!result) return null;

    return (
        <div className="flex flex-col gap-4">
            <section className="rounded-xl border border-zinc-200 bg-white p-6">
                <p className="text-sm text-zinc-500">Match score</p>
                <p className="text-5xl font-bold">{result.score}/100</p>
                <p className="mt-3 text-zinc-700">{result.summary}</p>
            </section>

            <section className="rounded-xl border border-zinc-200 bg-white p-6">
                <h3 className="mb-4 font-semibold">Score by area</h3>
                {/* <ScoreChart scores={result.categoryScores} /> */}
            </section>

            <div className="grid gap-4 sm:grid-cols-2">
                <List title="Strengths" items={result.strengths} />
                <List title="Improvements" items={result.improvements} />
                <List title="Matched keywords" items={result.matchedKeywords} />
                <List title="Missing keywords" items={result.missingKeywords} />
            </div>
        </div>
    );
}
