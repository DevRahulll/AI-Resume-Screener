"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const isLogin = mode === "login";

    //sends a POST to one of our route.ts files. On Success the server has set the cookie
    async function callApi(url: string, body: object) {
        setLoading(true);
        setError("");

        try {
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error ?? "Something went wrong");
                return;
            }
            router.push("/review");
            router.refresh();
        } catch {
            setError("Network error. Please try again");
        } finally {
            setLoading(false);
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (isLogin) {
            callApi("/api/auth/login", { email, password });
        } else {
            callApi("/api/auth/signup", { name, email, password });
        }
    }

    return (
        <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-6">
            <h1 className="mb-6 text-2xl font-bold">
                {isLogin ? "Log in" : "Create an Account"}
            </h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                {isLogin ? null : (
                    <input
                        type="text"
                        placeholder="ram"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="rounded-lg border border-zinc-300 bg-white px-3 py-2"
                    />
                )}
                <input
                    type="email"
                    placeholder="ram@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="rounded-lg border border-zinc-300 bg-white px-3 py-2"
                />
                <input
                    type="password"
                    placeholder="xxxxxx"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="rounded-lg border border-zinc-300 bg-white px-3 py-2"
                />
                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-black px-4 py-2 font-medium text-white disabled:opacity-50"
                >
                    {loading
                        ? "Please wait..."
                        : isLogin
                          ? "Log in"
                          : "Sign up"}
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-zinc-600">
                {isLogin ? "No account? " : "Already have an account? "}
                <Link
                    href={isLogin ? "/signup" : "/login"}
                    className="font-medium underline"
                >
                    {isLogin ? "Sign up" : "Log in"}
                </Link>
            </p>
        </main>
    );
}
