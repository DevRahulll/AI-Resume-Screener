// The shape of one review. The API route sends it, the page shows it.
export type CategoryScore = {
    category: string; // e.g. "Skills match"
    score: number; // 0-100
};

export type ReviewResult = {
    score: number; // 0-100: how well the resume matches the job description
    summary: string;
    categoryScores: CategoryScore[]; // drawn as the horizontal bar chart
    matchedKeywords: string[];
    missingKeywords: string[];
    strengths: string[];
    improvements: string[];
};
