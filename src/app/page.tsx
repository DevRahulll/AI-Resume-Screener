import { Suspense } from "react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/session";

async function HomeActions() {
    const user = await getCurrentUser();

    return user ? (
        <Link
            href="/review"
            className="rounded-lg bg-black px-5 py-2.5 font-medium text-white"
        >
            Go to reviewer
        </Link>
    ) : (
        <div className="flex gap-3">
            <Link
                href="/login"
                className="rounded-lg bg-black px-5 py-2.5 font-medium text-white"
            >
                Log in
            </Link>
            <Link
                href="/signup"
                className="rounded-lg border border-zinc-300 px-5 py-2.5 font-medium"
            >
                Sign up
            </Link>
        </div>
    );
}

export default function HomePage() {
    return (
        <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <h1 className="text-4xl font-bold tracking-tight">
                AI Resume Reviewer
            </h1>
            <p className="text-zinc-600">
                Upload your resume and a job description. Get a match score,
                missing keywords and clear improvements.
            </p>
            <Suspense
                fallback={
                    <p className="text-sm text-zinc-500" role="status">
                        Loading your account...
                    </p>
                }
            >
                <HomeActions />
            </Suspense>
        </main>
    );
}
