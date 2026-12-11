"use client";

import { useRef, useState } from "react";

type Props = {
    name: string; // the form field name the API reads: "resume" or "jdFile"
    title: string;
    hint: string;
    required?: boolean;
    onFileChange?: (file: File | null) => void;
};

const MAX_SIZE = 5 * 1024 * 1024; // 5 MB, same limit as the API

function formatSize(bytes: number) {
    return bytes > 1024 * 1024
        ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
        : `${Math.round(bytes / 1024)} KB`;
}

// Click-or-drop PDF picker. The real <input type="file"> stays in the page (hidden),
// so the form's FormData still contains the file.
export default function FileDrop({
    name,
    title,
    hint,
    required,
    onFileChange,
}: Props) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [dragging, setDragging] = useState(false);
    const [error, setError] = useState("");

    function clear() {
        if (inputRef.current) inputRef.current.value = "";
        setFile(null);
        onFileChange?.(null);
    }

    function pick(picked: File | undefined) {
        if (!picked) return;
        if (picked.type !== "application/pdf") {
            setError("Only PDF files are allowed.");
            clear();
            return;
        }
        if (picked.size > MAX_SIZE) {
            setError("That file is larger than 5 MB.");
            clear();
            return;
        }
        setError("");
        setFile(picked);
        onFileChange?.(picked);
    }

    function handleDrop(e: React.DragEvent<HTMLLabelElement>) {
        e.preventDefault();
        setDragging(false);
        if (inputRef.current && e.dataTransfer.files.length > 0) {
            inputRef.current.files = e.dataTransfer.files; // put the dropped file into the real input
            pick(e.dataTransfer.files[0]);
        }
    }

    return (
        <div>
            {file && (
                <div className="animate-fade-up flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-teal-700 shadow-sm">
                        <svg
                            viewBox="0 0 24 24"
                            className="h-5 w-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                            <path d="M14 3v5h5" />
                        </svg>
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                            {file.name}
                        </p>
                        <p className="text-xs text-stone-500">
                            {formatSize(file.size)} · PDF
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={clear}
                        className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-stone-600 transition hover:bg-white hover:text-red-600"
                    >
                        Remove
                    </button>
                </div>
            )}

            {/* Stays mounted (only hidden) so the file is always part of the form */}
            <label
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed px-4 py-8 text-center transition focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-teal-700 ${
                    file ? "hidden" : ""
                } ${dragging ? "border-teal-600 bg-teal-50" : "border-stone-300 bg-white hover:border-teal-500 hover:bg-teal-50/50"}`}
            >
                <svg
                    viewBox="0 0 24 24"
                    className={`h-7 w-7 transition ${dragging ? "-translate-y-1 text-teal-700" : "text-stone-400"}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M12 16V4m0 0 4 4m-4-4L8 8" />
                    <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
                </svg>
                <span className="font-medium">
                    {dragging ? "Drop it here" : title}
                </span>
                <span className="text-sm text-stone-500">{hint}</span>
                <input
                    ref={inputRef}
                    type="file"
                    name={name}
                    accept="application/pdf"
                    required={required}
                    className="sr-only"
                    onChange={(e) => pick(e.target.files?.[0])}
                />
            </label>

            {error && (
                <p role="alert" className="mt-2 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
