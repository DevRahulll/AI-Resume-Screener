import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import AuthForm from "@/components/AuthForm";

async function SignupContent() {
    if (await getCurrentUser()) redirect("/review");
    return <AuthForm mode="signup" />;
}

export default function SignupPage() {
    return (
        <Suspense fallback={<AuthForm mode="signup" />}>
            <SignupContent />
        </Suspense>
    );
}
