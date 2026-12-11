import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import GuestButton from "./GuestButton";

export async function HeroActions() {
    const user = await getCurrentUser();

    if (user) {
        return (
            <Link
                href="/review"
                className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-6 py-3.5 font-medium text-white shadow-sm transition hover:bg-teal-800 active:scale-[0.98]"
            >
                Go to reviewer
            </Link>
        );
    }

    return (
        <>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <GuestButton
                    variant="primary"
                    label="Try it as a guest"
                    className="sm:w-56"
                />
                <Link
                    href="/signup"
                    className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-6 py-3 font-medium transition hover:border-stone-400 hover:bg-stone-50 active:scale-[0.98]"
                >
                    Create free account
                </Link>
            </div>
            <p className="mt-3 text-sm text-stone-500">
                Guest login gives you{" "}
                <strong className="font-medium text-stone-700">
                    one review
                </strong>
                , no email needed.
            </p>
        </>
    );
}

export async function GuestBand() {
    const user = await getCurrentUser();
    if (user) return null;

    return (
        <section id="guest" className="mx-auto mt-24 w-full max-w-5xl px-6">
            <div className="bg-dots-light relative overflow-hidden rounded-3xl bg-teal-800 px-8 py-12 text-white sm:px-12">
                <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
                    <div>
                        <h2 className="text-3xl font-semibold tracking-tight">
                            No account? Login as guest.
                        </h2>
                        <p className="mt-3 max-w-lg text-teal-50">
                            Get one full review without giving us an email or a
                            password. If it helps, create an account and keep
                            going.
                        </p>
                        <ul className="mt-5 flex flex-col gap-2 text-sm text-teal-50">
                            <li>✓ One review per guest</li>
                            <li>
                                ✓ The same full result as a signed-in account
                            </li>
                            <li>✓ Sign up any time to review more</li>
                        </ul>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-sm">
                        <GuestButton
                            variant="primary"
                            label="Login as guest"
                            className="[&_button]:bg-white [&_button]:text-teal-900 [&_button:hover]:bg-teal-50"
                        />
                        <p className="mt-3 text-center text-xs text-teal-100">
                            Takes one click. Your guest review is saved to that
                            session.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
