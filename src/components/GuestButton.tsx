"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Spinner from "./Spinner";

type Props = {
    variant?: "primary" | "outline";
    label?: string;
    className?: string;
};

export default function GuestButton({
    variant = "outline",
    label = "Login as guest",
    className = "",
}: Props) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function loginAsGuest() {
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/guest", { method: "POST" });
            if (!res.ok) {
                setError("Could not start a guest session. Please try again.");
                setLoading(false);
                return;
            }
            router.push("/review");
            router.refresh();
        } catch {
            setError("Network error. Please try again.");
            setLoading(false);
        }
    }

    const styles =
        variant === "primary"
            ? "bg-teal-700 text-white shadow-sm hover:bg-teal-800"
            : "border border-stone-300 bg-white text-stone-900 hover:border-stone-400 hover:bg-stone-50";

    return (
        <div className={className}>
            <button
                type="button"
                onClick={loginAsGuest}
                disabled={loading}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${styles}`}
            >
                {loading && <Spinner />}
                {loading ? "Starting guest session..." : label}
            </button>
            {error && (
                <p role="alert" className="mt-2 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
