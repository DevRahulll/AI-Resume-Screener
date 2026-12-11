import { Suspense } from "react";
import LogoutButton from "@/components/Logout";
import ReviewForm from "@/components/ReviewForm";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

async function ReviewContent() {
    const user = await getCurrentUser();
    console.log("User", user);
    if (!user) redirect("/login");

    //server componenets can talk to the db directly
    const guestUsedReview =
        user.isGuest &&
        (await prisma.review.count({ where: { userId: user.id } })) >= 1;

    return (
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
            <header className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Review your resume</h1>
                    <p className="text-sm text-zinc-500">
                        {user.isGuest
                            ? "Guest account: 1 free review"
                            : user.email}
                    </p>
                </div>
                <LogoutButton />
            </header>

            <ReviewForm
                isGuest={user.isGuest}
                guestUsedReview={guestUsedReview}
            />
        </main>
    );
}

export default function ReviewPage() {
    return (
        <Suspense
            fallback={
                <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
                    <p className="text-sm text-zinc-500" role="status">
                        Loading your reviewer...
                    </p>
                </main>
            }
        >
            <ReviewContent />
        </Suspense>
    );
}
