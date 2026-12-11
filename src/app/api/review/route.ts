import { prisma } from "@/lib/db";
import { pdfToText, reviewResume } from "@/lib/review";
import { getCurrentUser } from "@/lib/session";
import { NextResponse } from "next/server";

const MAX_PDF_SIZE = 5 * 1024 * 1024; //5mb

function isPdf(file: unknown): file is File {
    return (
        file instanceof File && file.size > 0 && file.type === "application/pdf"
    );
}

//post /api/review
export async function POST(request: Request) {
    //must be logged in
    // a guest may review only once
    // read and check the form data
    //pdf -> text
    // ask the llm, then save. we save only after success, so a failed ai call does not use up the gues't one review

    const user = await getCurrentUser();
    if (!user) {
        return NextResponse.json(
            { error: "Please log in first" },
            { status: 401 },
        );
    }

    if (user.isGuest) {
        const reviewsDone = await prisma.review.count({
            where: { userId: user.id },
        });
        if (reviewsDone >= 1) {
            return NextResponse.json(
                {
                    error: "Guests get one free review. Sign up to review more resumes.",
                },
                { status: 403 },
            );
        }
    }

    const form = await request.formData();
    const resume = form.get("resume");
    const jdFile = form.get("jdFile");
    const jdText = String(form.get("jobDescription") ?? "").trim();

    if (!isPdf(resume) || resume.size > MAX_PDF_SIZE) {
        return NextResponse.json(
            { error: "Upload your resume as a PDF (max 5 MB)." },
            { status: 400 },
        );
    }

    if (
        jdFile instanceof File &&
        jdFile.size > 0 &&
        (!isPdf(jdFile) || jdFile.size > MAX_PDF_SIZE)
    ) {
        return NextResponse.json(
            { error: "The job description file must be a PDF (max 5 MB)." },
            { status: 400 },
        );
    }

    if (!jdText && !isPdf(jdFile)) {
        return NextResponse.json(
            { error: "Paste the job description or upload it as a PDF." },
            { status: 400 },
        );
    }

    let resumeText = "";
    let jobDescription = jdText;
    try {
        resumeText = await pdfToText(resume);

        if (isPdf(jdFile)) jobDescription = await pdfToText(jdFile);
    } catch {
        return NextResponse.json(
            { error: "Could not read the PDF. Is it a valid file?" },
            { status: 400 },
        );
    }

    if (!resumeText || !jobDescription) {
        return NextResponse.json(
            {
                error: "No text found in the PDF. Scanned (image-only) PDFs are not supported.",
            },
            { status: 400 },
        );
    }

    // llm
    try {
        const result = await reviewResume(resumeText, jobDescription);

        await prisma.review.create({
            data: { userId: user.id, score: result.score, result },
        });

        return NextResponse.json(result);
    } catch (error) {
        console.error("Review failed:", error);
        return NextResponse.json(
            { error: "The AI review failed. Please try again." },
            { status: 502 },
        );
    }
}
