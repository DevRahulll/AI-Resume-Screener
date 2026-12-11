import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
    return (
        <Link
            href="/"
            className="flex items-center gap-2.5 font-semibold tracking-tight whitespace-nowrap"
        >
            <span
                className={`grid h-8 w-8 place-items-center rounded-lg ${
                    light ? "bg-white text-teal-800" : "bg-teal-700 text-white"
                }`}
            >
                <svg
                    viewBox="0 0 24 24"
                    className="h-4.5 w-4.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                    <path d="M14 3v5h5" />
                    <path d="m9 15 2 2 4-4" />
                </svg>
            </span>
            <span className={light ? "text-white" : ""}>
                AI Resume Reviewer
            </span>
        </Link>
    );
}
