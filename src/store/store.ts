import { ReviewResult } from "@/lib/types";
import { create } from "zustand";

type ReviewState = {
    result: ReviewResult | null;
    loading: boolean;
    error: string;
    submit: (formData: FormData) => Promise<void>;
};

export const useReviewStore = create<ReviewState>((set) => ({
    result: null,
    loading: false,
    error: "",

    submit: async (FormData) => {
        set({ loading: true, error: "", result: null });

        try {
            const res = await fetch("/api/review", {
                method: "POST",
                body: FormData,
            });
            const data = await res.json();
            if (!res.ok) {
                set({
                    error: data.error ?? "Something went wrong",
                    loading: false,
                });
                return;
            }
            set({ result: data, loading: false });
        } catch {
            set({ error: "Network error. Please try again.", loading: false });
        }
    },
}));
