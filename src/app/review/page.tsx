import { Suspense } from "react";
import LogoutButton from "@/components/Logout";
import Logo from "@/components/Logo";
import ReviewForm from "@/components/ReviewForm";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import type { ReviewResult } from "@/lib/types";
import { redirect } from "next/navigation";

async function ReviewContent() {
    const user = await getCurrentUser();
    if (!user) redirect("/login");

    // Server components can talk to the database directly.
    // A guest who already used their review sees that saved review again after a reload.
    const savedReview = user.isGuest
        ? await prisma.review.findFirst({
              where: { userId: user.id },
              orderBy: { createdAt: "desc" },
          })
        : null;

    const displayName = user.isGuest
        ? "Guest"
        : (user.name ?? user.email ?? "You");

    return (
        <>
            <header className="border-b border-stone-200 bg-white/80 backdrop-blur">
                <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-6 py-3.5">
                    <Logo />
                    <div className="flex items-center gap-3">
                        <div className="hidden items-center gap-2.5 sm:flex">
                            <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-100 text-sm font-semibold text-teal-800">
                                {displayName.charAt(0).toUpperCase()}
                            </span>
                            <div className="leading-tight">
                                <p className="text-sm font-medium">
                                    {displayName}
                                </p>
                                {user.isGuest ? (
                                    <p className="text-xs text-amber-700">
                                        1 review per guest
                                    </p>
                                ) : (
                                    user.email && (
                                        <p className="text-xs text-stone-500">
                                            {user.email}
                                        </p>
                                    )
                                )}
                            </div>
                        </div>
                        <LogoutButton />
                    </div>
                </div>
            </header>

            <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-semibold tracking-tight">
                        Review your resume
                    </h1>
                    <p className="mt-1.5 text-stone-600">
                        Add your resume and the job you are applying for. You
                        get a score and what to fix.
                    </p>
                </div>

                <ReviewForm
                    isGuest={user.isGuest}
                    guestUsedReview={savedReview !== null}
                    savedResult={
                        savedReview
                            ? (savedReview.result as unknown as ReviewResult)
                            : null
                    }
                />
            </main>
        </>
    );
}

function ReviewSkeleton() {
    return (
        <main
            className="mx-auto w-full max-w-3xl flex-1 px-6 py-10"
            role="status"
            aria-label="Loading your reviewer"
        >
            <div className="h-9 w-72 animate-pulse rounded-lg bg-stone-200" />
            <div className="mt-8 h-52 animate-pulse rounded-2xl bg-stone-200/70" />
            <div className="mt-6 h-64 animate-pulse rounded-2xl bg-stone-200/70" />
        </main>
    );
}

export default function ReviewPage() {
    return (
        <Suspense fallback={<ReviewSkeleton />}>
            <ReviewContent />
        </Suspense>
    );
}
