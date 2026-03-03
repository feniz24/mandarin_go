import { auth } from "@/auth"
import { redirect } from "next/navigation"
import LoginForm from "./LoginForm"

export default async function LoginPage() {
    const session = await auth()

    if (session) {
        redirect('/')
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <div className="w-full max-w-md p-8 glass-panel rounded-3xl border border-[var(--border)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />

                <h1 className="text-3xl font-bold font-outfit text-[var(--primary)] mb-2 text-center">
                    Welcome Back 学习者
                </h1>
                <p className="text-[var(--text-secondary)] mb-8 text-center text-sm font-medium">
                    Please log in to sync your progress
                </p>

                <LoginForm />

                <div className="mt-8 pt-6 border-t border-[var(--border-light)] text-center">
                    <p className="text-xs text-[var(--text-secondary)]">
                        Demonstration Authentication. You can type any unused username and password to create a guest account instantly.
                    </p>
                </div>
            </div>
        </div>
    )
}
