'use client'

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { LogIn } from "lucide-react"

export default function LoginForm() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        const fd = new FormData(e.currentTarget)
        const username = fd.get('username') as string
        const password = fd.get('password') as string

        try {
            const res = await signIn("credentials", {
                username,
                password,
                redirect: false
            })

            if (res?.error) {
                setError("Login failed. Check your credentials.")
            } else {
                router.push("/")
                router.refresh()
            }
        } catch (err) {
            setError("Something went wrong.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 relative z-10">
            {error && (
                <div className="bg-rose-100 text-rose-600 p-3 rounded-xl text-sm font-medium border border-rose-200">
                    {error}
                </div>
            )}
            <div className="flex flex-col gap-1.5">
                <label className="text-sm font-bold text-[var(--text-secondary)] pl-1">Username / Email</label>
                <input
                    name="username"
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-base transition-shadow"
                    placeholder="Enter username..."
                />
            </div>

            <div className="flex flex-col gap-1.5 mb-2">
                <label className="text-sm font-bold text-[var(--text-secondary)] pl-1">Password</label>
                <input
                    name="password"
                    type="password"
                    required
                    className="w-full px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-base transition-shadow"
                    placeholder="••••••••"
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-[var(--primary)] text-white font-bold py-3.5 px-4 rounded-xl hover:bg-[var(--primary-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2 shadow-md shadow-primary/20"
            >
                {loading ? "Authenticating..." : (
                    <>
                        <LogIn size={18} /> Sign In
                    </>
                )}
            </button>
            <div className="mt-4 text-center">
                <p className="text-sm font-bold text-[var(--text-secondary)] mb-1">
                    Don't have an account?
                </p>
                <p className="text-xs text-[var(--text-secondary)] bg-[var(--bg-secondary)]/50 p-2 rounded-lg border border-[var(--border)] inline-block">
                    Just enter a new username and password above.<br />We'll automatically create a secure local account for you!
                </p>
            </div>
        </form>
    )
}
