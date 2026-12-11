"use client";

import { useEffect, useRef, useState } from "react";
import Spinner from "./Spinner";

const STEPS = [
    "Reading your PDFs",
    "Comparing your resume with the job description",
    "Scoring each area",
    "Writing your improvements",
];

// Shown while the review request is running. The steps are a visual guide only:
// the server does not report its real progress.
export default function LoadingReview() {
    const [step, setStep] = useState(0);
    const boxRef = useRef<HTMLDivElement>(null);

    // make sure the person sees that something is happening, even on a small screen
    useEffect(() => {
        boxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, []);

    useEffect(() => {
        const id = setInterval(
            () => setStep((s) => Math.min(s + 1, STEPS.length - 1)),
            4500,
        );
        return () => clearInterval(id);
    }, []);

    return (
        <div
            ref={boxRef}
            role="status"
            aria-live="polite"
            className="animate-fade-up rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
        >
            <p className="font-semibold">Reviewing your resume</p>
            <p className="mt-0.5 text-sm text-stone-500">
                This can take up to a minute. Please keep this tab open.
            </p>

            <div className="relative mt-4 h-1.5 overflow-hidden rounded-full bg-stone-200">
                <div className="animate-indeterminate absolute inset-y-0 left-0 w-1/4 rounded-full bg-teal-600" />
            </div>

            <ul className="mt-5 flex flex-col gap-3 text-sm">
                {STEPS.map((label, i) => (
                    <li
                        key={label}
                        className={`flex items-center gap-3 transition ${i > step ? "text-stone-400" : "text-stone-800"}`}
                    >
                        {i < step ? (
                            <span className="grid h-5 w-5 place-items-center rounded-full bg-teal-700 text-white">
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
                                    <path d="m5 12 5 5 9-10" />
                                </svg>
                            </span>
                        ) : i === step ? (
                            <Spinner className="h-5 w-5 text-teal-700" />
                        ) : (
                            <span className="h-5 w-5 rounded-full border-2 border-stone-300" />
                        )}
                        {label}
                    </li>
                ))}
            </ul>
        </div>
    );
}
