"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Spinner from "./Spinner";
import Logo from "./Logo";
import GuestButton from "./GuestButton";

// 0 = empty, 1 = weak, 2 = okay, 3 = strong
function passwordStrength(password: string) {
    if (!password) return 0;
    let points = 0;
    if (password.length >= 5) points++;
    if (password.length >= 8) points++;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) points++;
    return Math.max(1, points);
}

const STRENGTH_LABEL = ["", "Weak", "Okay", "Strong"];
const STRENGTH_COLOR = ["", "bg-red-500", "bg-amber-500", "bg-emerald-600"];

const inputStyle =
    "w-full rounded-xl border bg-white px-4 py-3 outline-none transition placeholder:text-stone-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/15";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [touched, setTouched] = useState({ email: false, password: false });
    const [error, setError] = useState("");
    const [errorKey, setErrorKey] = useState(0);
    const [loading, setLoading] = useState(false);

    const isLogin = mode === "login";
    const strength = passwordStrength(password);

    const emailError =
        touched.email && !/^\S+@\S+\.\S+$/.test(email)
            ? "Enter a valid email address."
            : "";
    const passwordError =
        touched.password && !isLogin && password.length < 5
            ? "Use at least 5 characters."
            : "";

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
                setErrorKey((k) => k + 1);
                return;
            }
            router.push("/review");
            router.refresh();
        } catch {
            setError("Network error. Please try again");
            setErrorKey((k) => k + 1);
        } finally {
            setLoading(false);
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        setTouched({ email: true, password: true });
        if (isLogin) {
            callApi("/api/auth/login", { email, password });
        } else {
            callApi("/api/auth/signup", { name, email, password });
        }
    }

    return (
        <main className="grid min-h-screen flex-1 lg:grid-cols-[1fr_1.1fr]">
            {/* Left: brand panel (hidden on small screens) */}
            <aside className="bg-dots-light relative hidden flex-col justify-between overflow-hidden bg-teal-800 p-12 text-white lg:flex">
                <Logo light />

                <div className="max-w-md">
                    <h2 className="text-4xl leading-tight font-semibold tracking-tight">
                        See how your resume stacks up against the job.
                    </h2>
                    <ul className="mt-8 flex flex-col gap-4 text-teal-50">
                        {[
                            "A match score out of 100",
                            "A bar chart of six areas, from skills to clarity",
                            "The keywords you are missing, and what to fix",
                        ].map((item) => (
                            <li key={item} className="flex items-start gap-3">
                                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/15">
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="h-3 w-3"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="m5 12 5 5 9-10" />
                                    </svg>
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <p className="rounded-xl border border-white/15 bg-white/10 p-4 text-sm text-teal-50">
                    <span className="font-semibold text-white">
                        Just looking around?
                    </span>{" "}
                    Use{" "}
                    <span className="font-semibold text-white">
                        Login as guest
                    </span>{" "}
                    for one free review. No email, no password.
                </p>
            </aside>

            {/* Right: the form */}
            <section className="flex items-center justify-center px-6 py-12">
                <div className="animate-fade-up w-full max-w-sm">
                    <div className="mb-8 lg:hidden">
                        <Logo />
                    </div>

                    <h1 className="text-3xl font-semibold tracking-tight">
                        {isLogin ? "Welcome back" : "Create your account"}
                    </h1>
                    <p className="mt-1.5 text-stone-600">
                        {isLogin
                            ? "Log in to review your resume."
                            : "Review as many resumes as you like."}
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="mt-8 flex flex-col gap-4"
                    >
                        {!isLogin && (
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    Name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className={`${inputStyle} border-stone-300`}
                                />
                            </div>
                        )}

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-1.5 block text-sm font-medium"
                            >
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onBlur={() =>
                                    setTouched((t) => ({ ...t, email: true }))
                                }
                                required
                                aria-invalid={!!emailError}
                                className={`${inputStyle} ${emailError ? "border-red-400" : "border-stone-300"}`}
                            />
                            {emailError && (
                                <p className="mt-1.5 text-sm text-red-600">
                                    {emailError}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="mb-1.5 block text-sm font-medium"
                            >
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete={
                                        isLogin
                                            ? "current-password"
                                            : "new-password"
                                    }
                                    placeholder={
                                        isLogin
                                            ? "Your password"
                                            : "At least 5 characters"
                                    }
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    onBlur={() =>
                                        setTouched((t) => ({
                                            ...t,
                                            password: true,
                                        }))
                                    }
                                    required
                                    aria-invalid={!!passwordError}
                                    className={`${inputStyle} pr-16 ${passwordError ? "border-red-400" : "border-stone-300"}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-pressed={showPassword}
                                    className="absolute inset-y-0 right-2 my-auto h-8 rounded-lg px-2.5 text-sm font-medium text-stone-600 transition hover:bg-stone-100"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                            {passwordError && (
                                <p className="mt-1.5 text-sm text-red-600">
                                    {passwordError}
                                </p>
                            )}

                            {!isLogin && password && (
                                <div
                                    className="mt-2.5 flex items-center gap-3"
                                    aria-live="polite"
                                >
                                    <div className="flex flex-1 gap-1.5">
                                        {[1, 2, 3].map((level) => (
                                            <div
                                                key={level}
                                                className={`h-1.5 flex-1 rounded-full transition-colors ${
                                                    strength >= level
                                                        ? STRENGTH_COLOR[
                                                              strength
                                                          ]
                                                        : "bg-stone-200"
                                                }`}
                                            />
                                        ))}
                                    </div>
                                    <span className="w-12 text-right text-xs text-stone-500">
                                        {STRENGTH_LABEL[strength]}
                                    </span>
                                </div>
                            )}
                        </div>

                        {error && (
                            <p
                                key={errorKey}
                                role="alert"
                                className="animate-shake rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                            >
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-teal-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                        >
                            {loading && <Spinner />}
                            {loading
                                ? "Please wait..."
                                : isLogin
                                  ? "Log in"
                                  : "Create account"}
                        </button>
                    </form>

                    <div className="my-6 flex items-center gap-3 text-xs tracking-wide text-stone-400 uppercase">
                        <span className="h-px flex-1 bg-stone-200" />
                        or
                        <span className="h-px flex-1 bg-stone-200" />
                    </div>

                    <GuestButton label="Login as guest" />
                    <p className="mt-2 text-center text-xs text-stone-500">
                        Guests get{" "}
                        <strong className="font-medium text-stone-700">
                            1 free review
                        </strong>
                        . Create an account to review more.
                    </p>

                    <p className="mt-8 text-center text-sm text-stone-600">
                        {isLogin
                            ? "No account yet? "
                            : "Already have an account? "}
                        <Link
                            href={isLogin ? "/signup" : "/login"}
                            className="font-medium text-teal-700 underline-offset-4 hover:underline"
                        >
                            {isLogin ? "Sign up" : "Log in"}
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
