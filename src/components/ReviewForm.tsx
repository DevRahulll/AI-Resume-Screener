"use client";

import { useReviewStore } from "@/store/store";
import type { ReviewResult as ReviewResultType } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";
import FileDrop from "./FileDrop";
import LoadingReview from "./LoadingReview";
import ReviewResult from "./ReviewResult";
import Spinner from "./Spinner";

type Props = {
    isGuest: boolean;
    guestUsedReview: boolean;
    savedResult: ReviewResultType | null; // a guest's finished review, loaded from the database
};

const MAX_JD_CHARS = 10000; // the API only reads this many characters

export default function ReviewForm({
    isGuest,
    guestUsedReview,
    savedResult,
}: Props) {
    const { submit, result, loading, error } = useReviewStore((state) => state);

    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [jdMode, setJdMode] = useState<"text" | "pdf">("text");
    const [jdText, setJdText] = useState("");
    const [jdFile, setJdFile] = useState<File | null>(null);

    // A guest has used their one review: show it (saved or just finished) and a sign-up prompt
    const guestDone = guestUsedReview || (isGuest && result !== null);
    if (guestDone) {
        const finished = result ?? savedResult;
        return (
            <div className="flex flex-col gap-6">
                <div className="animate-fade-up flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="font-semibold text-amber-950">
                            You have used your free guest review.
                        </p>
                        <p className="mt-0.5 text-sm text-amber-900/80">
                            Create an account to review more resumes against
                            more jobs.
                        </p>
                    </div>
                    <Link
                        href="/signup"
                        className="shrink-0 rounded-xl bg-teal-700 px-5 py-3 text-center font-medium text-white shadow-sm transition hover:bg-teal-800 active:scale-[0.98]"
                    >
                        Create free account
                    </Link>
                </div>
                {finished && <ReviewResult result={finished} />}
            </div>
        );
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        // FormData collects every input by its "name" attribute, including the files.
        submit(new FormData(e.currentTarget));
    }

    const hasJd =
        jdMode === "text" ? jdText.trim().length > 0 : jdFile !== null;
    const canSubmit = resumeFile !== null && hasJd && !loading;

    return (
        <div className="flex flex-col gap-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <fieldset
                    disabled={loading}
                    className="flex min-w-0 flex-col gap-6 disabled:opacity-70"
                >
                    {/* Step 1 */}
                    <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-4 flex items-center gap-3 font-semibold">
                            <span className="grid h-7 w-7 place-items-center rounded-full bg-teal-700 text-sm text-white">
                                1
                            </span>
                            Your resume
                        </h2>
                        <FileDrop
                            name="resume"
                            title="Drop your resume here, or click to choose"
                            hint="PDF with selectable text, up to 5 MB"
                            required
                            onFileChange={setResumeFile}
                        />
                    </section>

                    {/* Step 2 */}
                    <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <h2 className="flex items-center gap-3 font-semibold">
                                <span className="grid h-7 w-7 place-items-center rounded-full bg-teal-700 text-sm text-white">
                                    2
                                </span>
                                The job description
                            </h2>

                            <div
                                role="tablist"
                                aria-label="Job description input"
                                className="flex rounded-xl bg-stone-100 p-1 text-sm"
                            >
                                {(["text", "pdf"] as const).map((m) => (
                                    <button
                                        key={m}
                                        type="button"
                                        role="tab"
                                        aria-selected={jdMode === m}
                                        onClick={() => setJdMode(m)}
                                        className={`rounded-lg px-3.5 py-1.5 font-medium transition ${
                                            jdMode === m
                                                ? "bg-white text-stone-900 shadow-sm"
                                                : "text-stone-500 hover:text-stone-800"
                                        }`}
                                    >
                                        {m === "text"
                                            ? "Paste text"
                                            : "Upload PDF"}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {jdMode === "text" ? (
                            <div>
                                <textarea
                                    name="jobDescription"
                                    rows={8}
                                    value={jdText}
                                    onChange={(e) => setJdText(e.target.value)}
                                    placeholder="Paste the full job description here..."
                                    className="w-full resize-y rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none transition placeholder:text-stone-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/15"
                                />
                                <p
                                    className={`mt-1.5 text-right text-xs tabular-nums ${jdText.length > MAX_JD_CHARS ? "text-amber-700" : "text-stone-400"}`}
                                >
                                    {jdText.length.toLocaleString()} /{" "}
                                    {MAX_JD_CHARS.toLocaleString()} characters
                                    {jdText.length > MAX_JD_CHARS &&
                                        " (the rest will be ignored)"}
                                </p>
                            </div>
                        ) : (
                            <FileDrop
                                name="jdFile"
                                title="Drop the job description PDF here, or click to choose"
                                hint="PDF with selectable text, up to 5 MB"
                                onFileChange={setJdFile}
                            />
                        )}
                    </section>

                    {isGuest && (
                        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                            Guest account: you can run <strong>one</strong>{" "}
                            review. Make it count.
                        </p>
                    )}

                    {error && (
                        <p
                            role="alert"
                            className="animate-shake rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {error}
                        </p>
                    )}
                </fieldset>

                <div>
                    <button
                        type="submit"
                        disabled={!canSubmit}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3.5 text-base font-medium text-white shadow-sm transition hover:bg-teal-800 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:shadow-none"
                    >
                        {loading && <Spinner />}
                        {loading ? "Reviewing..." : "Review my resume"}
                    </button>
                    {!canSubmit && !loading && (
                        <p className="mt-2 text-center text-sm text-stone-500">
                            Add your resume and a job description to continue.
                        </p>
                    )}
                </div>
            </form>

            {loading && <LoadingReview />}
            {result && !loading && <ReviewResult result={result} />}
        </div>
    );
}
