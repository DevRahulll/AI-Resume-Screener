import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

async function LoginContent() {
    const user = await getCurrentUser();
    if (user && !user.isGuest) redirect("/review");

    return <AuthForm mode="login" />;
}

export default function LoginPage() {
    return (
        <Suspense fallback={<AuthForm mode="login" />}>
            <LoginContent />
        </Suspense>
    );
}
