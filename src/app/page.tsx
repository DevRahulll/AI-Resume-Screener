import Link from "next/link";
import { Suspense } from "react";
import { GuestBand, HeroActions } from "@/components/LandingActions";
import Logo from "@/components/Logo";
import NavActions from "@/components/NavActions";
import ScoreChart from "@/components/ScoreChart";
import ScoreRing from "@/components/ScoreRing";

const EXAMPLE_SCORES = [
    { category: "Skills match", score: 84 },
    { category: "Experience", score: 72 },
    { category: "Education", score: 90 },
    { category: "Keywords", score: 61 },
    { category: "Impact and results", score: 55 },
    { category: "Clarity and format", score: 80 },
];

const STEPS = [
    {
        title: "Upload your resume",
        text: "A PDF with selectable text, up to 5 MB.",
    },
    {
        title: "Add the job description",
        text: "Paste the text, or upload it as a PDF.",
    },
    {
        title: "Read your review",
        text: "A score, a breakdown by area, keyword gaps and concrete fixes.",
    },
];

const FEATURES = [
    {
        title: "Overall match score",
        text: "One number from 0 to 100 that says how well your resume fits this job.",
    },
    {
        title: "Score by area",
        text: "Skills, experience, education, keywords, impact and clarity, shown as a bar chart.",
    },
    {
        title: "Keyword gap",
        text: "See which words from the job description you already use and which are missing.",
    },
    {
        title: "Strengths and fixes",
        text: "What already works, and a short list of changes worth making first.",
    },
];

function ButtonsFallback() {
    return (
        <div className="flex gap-3" aria-hidden="true">
            <div className="h-12 w-56 animate-pulse rounded-xl bg-stone-200" />
            <div className="h-12 w-44 animate-pulse rounded-xl bg-stone-200" />
        </div>
    );
}

// The page itself is static. Only the parts that depend on the logged-in user sit inside <Suspense>.
export default function HomePage() {
    return (
        <div className="flex flex-1 flex-col">
            <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
                <Logo />
                <Suspense
                    fallback={<div className="h-9 w-40" aria-hidden="true" />}
                >
                    <NavActions />
                </Suspense>
            </header>

            <main className="flex-1">
                {/* Hero */}
                <section className="bg-dots relative">
                    <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-6 pt-12 pb-20 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
                        <div className="animate-fade-up">
                            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-sm font-medium text-teal-900">
                                <span className="h-2 w-2 rounded-full bg-teal-600" />
                                Free to try with guest login
                            </span>
                            <h1 className="mt-5 text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
                                Find out how well your resume fits the job.
                            </h1>
                            <p className="mt-5 max-w-xl text-lg text-stone-600">
                                Upload your resume and a job description. You
                                get a match score, a breakdown by area, and the
                                keywords you are missing.
                            </p>
                            <div className="mt-8">
                                <Suspense fallback={<ButtonsFallback />}>
                                    <HeroActions />
                                </Suspense>
                            </div>
                        </div>

                        {/* Example result, built from the same components the real result uses */}
                        <div
                            className="animate-fade-up [animation-delay:150ms]"
                            aria-label="Example review"
                        >
                            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xl shadow-stone-900/5 sm:p-6">
                                <div className="mb-4 flex items-center justify-between">
                                    <p className="text-sm font-semibold">
                                        Example review
                                    </p>
                                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                                        Strong match
                                    </span>
                                </div>
                                <div className="flex items-center gap-5">
                                    <ScoreRing score={78} size={112} />
                                    <p className="text-sm text-stone-600">
                                        Solid frontend background. Add GraphQL
                                        and CI/CD experience to close the gaps.
                                    </p>
                                </div>
                                <div className="mt-4 border-t border-stone-100 pt-3">
                                    <ScoreChart scores={EXAMPLE_SCORES} />
                                </div>
                                <div className="mt-3 flex flex-wrap gap-2 border-t border-stone-100 pt-4 text-xs">
                                    {["React", "TypeScript", "REST APIs"].map(
                                        (k) => (
                                            <span
                                                key={k}
                                                className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-900"
                                            >
                                                {k}
                                            </span>
                                        ),
                                    )}
                                    {["GraphQL", "Docker", "CI/CD"].map((k) => (
                                        <span
                                            key={k}
                                            className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-amber-950"
                                        >
                                            Missing: {k}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How it works */}
                <section className="mx-auto w-full max-w-5xl px-6 pt-8">
                    <h2 className="text-2xl font-semibold tracking-tight">
                        How it works
                    </h2>
                    <ol className="mt-6 grid gap-5 md:grid-cols-3">
                        {STEPS.map((s, i) => (
                            <li
                                key={s.title}
                                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-700 text-sm font-semibold text-white">
                                    {i + 1}
                                </span>
                                <h3 className="mt-4 font-semibold">
                                    {s.title}
                                </h3>
                                <p className="mt-1.5 text-sm text-stone-600">
                                    {s.text}
                                </p>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* What you get */}
                <section className="mx-auto mt-20 w-full max-w-5xl px-6">
                    <h2 className="text-2xl font-semibold tracking-tight">
                        What is in a review
                    </h2>
                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                        {FEATURES.map((f) => (
                            <div
                                key={f.title}
                                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <h3 className="font-semibold">{f.title}</h3>
                                <p className="mt-1.5 text-sm text-stone-600">
                                    {f.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <Suspense fallback={null}>
                    <GuestBand />
                </Suspense>
            </main>

            <footer className="mx-auto mt-20 w-full max-w-5xl border-t border-stone-200 px-6 py-8 text-sm text-stone-500">
                <p>
                    Your PDF is turned into text and sent to OpenAI to write the
                    review. Only the review result is saved, not your file.
                </p>
                <p className="mt-2">
                    <Link
                        href="/login"
                        className="underline-offset-4 hover:underline"
                    >
                        Log in
                    </Link>
                    {" · "}
                    <Link
                        href="/signup"
                        className="underline-offset-4 hover:underline"
                    >
                        Sign up
                    </Link>
                </p>
            </footer>
        </div>
    );
}
