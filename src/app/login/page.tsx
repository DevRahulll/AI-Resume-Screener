import AuthForm from "@/components/AuthForm";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function LoginPage() {
    if (await getCurrentUser()) redirect("/review");

    return <AuthForm mode="login" />;
}
