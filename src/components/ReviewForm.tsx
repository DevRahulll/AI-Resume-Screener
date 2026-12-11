"use client";

import { useReviewStore } from "@/store/store";
import Link from "next/link";
import ReviewResult from "./ReviewResult";

type Props = {
    isGuest: boolean;
    guestUsedReview: boolean;
};

export default function ReviewForm({ isGuest, guestUsedReview }: Props) {
    const { submit, result, loading, error } = useReviewStore((state) => state);

    if (guestUsedReview) {
        return (
            <div className="rounded-xl border border-zinc-200 bg-white p-6">
                <p className="font-medium">
                    You have used your free guest review.
                </p>
                <p className="mt-1 text-zinc-600">
                    <Link href="/signup" className="font-medium underline">
                        Create an account
                    </Link>{" "}
                    to review more resumes.
                </p>
            </div>
        );
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        // FormData  will collects every input by its "name" attribute, including the files.
        submit(new FormData(e.currentTarget));
    }

    return (
        <div className="flex flex-col gap-8">
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 rounded-xl border border-zinc-200 bg-white p-6"
            >
                <label className="flex flex-col gap-1">
                    <span className="font-medium">Resume (PDF)</span>
                    <input
                        type="file"
                        name="resume"
                        accept="application/pdf"
                        required
                    />
                </label>

                <label className="flex flex-col gap-1">
                    <span className="font-medium">Job description</span>
                    <textarea
                        name="jobDescription"
                        rows={7}
                        placeholder="Paste the job description here..."
                        className="rounded-lg border border-zinc-300 px-3 py-2"
                    />
                </label>

                <label className="flex flex-col gap-1">
                    <span className="text-sm text-zinc-600">
                        ...or upload the job description as a PDF
                    </span>
                    <input type="file" name="jdFile" accept="application/pdf" />
                </label>

                {isGuest && (
                    <p className="text-sm text-amber-700">
                        Guest accounts can review only one resume.
                    </p>
                )}
                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-black px-4 py-2.5 font-medium text-white disabled:opacity-50"
                >
                    {loading
                        ? "Reviewing... (can take up to a minute)"
                        : "Review my resume"}
                </button>
            </form>

            {result && <ReviewResult />}
        </div>
    );
}
