'use client'

import { useState } from 'react'
import { AlertTriangle, BookOpen, X, LogOut } from 'lucide-react'
import { resetAllProgress, advanceToHSK3 } from '@/app/actions/progress'
import { useRouter } from 'next/navigation'
import { signOut } from 'next-auth/react'

export default function SettingsModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const [isResetting, setIsResetting] = useState(false)
    const [isAdvancing, setIsAdvancing] = useState(false)
    const router = useRouter()

    if (!isOpen) return null

    const handleReset = async () => {
        if (!confirm("Are you absolutely sure you want to delete all your progress? This cannot be undone.")) return

        setIsResetting(true)
        try {
            await resetAllProgress()
            alert("All progress has been reset successfully.")
            onClose()
            router.refresh() // Force next to reload the layout and all data
            window.location.reload() // Hard reload to guarantee all client states are flushed
        } catch (error) {
            console.error("Failed to reset:", error)
            alert("An error occurred. Please try again.")
        } finally {
            setIsResetting(false)
        }
    }

    const handleAdvance = async () => {
        if (!confirm("Are you sure you want to skip to HSK 3? All HSK 1 and 2 content will be marked as learned.")) return

        setIsAdvancing(true)
        try {
            await advanceToHSK3()
            alert("Successfully advanced to HSK 3!")
            onClose()
            router.refresh()
            window.location.reload()
        } catch (error) {
            console.error("Failed to advance:", error)
            alert("An error occurred. Please try again.")
        } finally {
            setIsAdvancing(false)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
                    <h2 className="text-lg font-bold">Settings</h2>
                    <button
                        onClick={onClose}
                        className="p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-primary)] rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6">
                    <div className="flex flex-col gap-6">
                        {/* Skip Level Options */}
                        <div className="border border-[var(--border)] rounded-xl p-4">
                            <h3 className="font-bold flex items-center gap-2 mb-2">
                                <BookOpen size={18} /> Lesson Progression
                            </h3>
                            <p className="text-sm text-[var(--text-secondary)] mb-4">
                                Already familiar with basic Mandarin? Skip directly to HSK 3 content.
                            </p>
                            <button
                                onClick={handleAdvance}
                                disabled={isAdvancing}
                                className="w-full py-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                            >
                                {isAdvancing ? "Processing..." : "Proceed to HSK 3"}
                            </button>
                        </div>

                        {/* Account Management */}
                        <div className="border border-[var(--border)] rounded-xl p-4">
                            <h3 className="font-bold flex items-center gap-2 mb-2 text-slate-700 dark:text-slate-300">
                                <LogOut size={18} /> Account
                            </h3>
                            <button
                                onClick={() => signOut({ callbackUrl: '/login' })}
                                className="w-full py-2 bg-[var(--bg-secondary)] hover:bg-[var(--border)] text-[var(--text-secondary)] hover:text-rose-500 font-medium rounded-lg transition-colors border border-transparent hover:border-rose-200"
                            >
                                Sign Out
                            </button>
                        </div>

                        {/* Danger Zone */}
                        <div className="border border-red-200 bg-red-50 dark:bg-red-900/10 dark:border-red-900/50 rounded-xl p-4">
                            <h3 className="text-red-600 dark:text-red-400 font-bold flex items-center gap-2 mb-2">
                                <AlertTriangle size={18} /> Danger Zone
                            </h3>
                            <p className="text-sm text-red-700/80 dark:text-red-300/80 mb-4">
                                This will permanently delete your streak, vocabulary history, and grammar progress tracking.
                            </p>
                            <button
                                onClick={handleReset}
                                disabled={isResetting}
                                className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                            >
                                {isResetting ? "Resetting..." : "Wipe All Data & Progress"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
