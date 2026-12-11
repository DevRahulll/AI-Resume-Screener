import Link from "next/link";
import { getCurrentUser } from "@/lib/session";

// Server component: reads the cookie, so the landing page wraps it in <Suspense>.
export default async function NavActions() {
    const user = await getCurrentUser();

    if (user) {
        return (
            <Link
                href="/review"
                className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-800 active:scale-[0.97]"
            >
                Open reviewer
            </Link>
        );
    }

    return (
        <div className="flex items-center gap-2">
            <Link
                href="/login"
                className="rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap text-stone-700 transition hover:bg-stone-200/60"
            >
                Log in
            </Link>
            <Link
                href="/signup"
                className="rounded-lg bg-stone-900 px-3.5 py-2 text-sm font-medium whitespace-nowrap text-white transition hover:bg-stone-700 active:scale-[0.97]"
            >
                Sign up
            </Link>
        </div>
    );
}
