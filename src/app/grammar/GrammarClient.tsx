'use client'

import { useState } from 'react'
import { Info, CheckCircle2, Circle, ChevronRight } from 'lucide-react'
import { updateGrammarProgress } from '@/app/actions/progress'
import { useRouter } from 'next/navigation'

type GrammarRule = {
    id: string
    hskLevel: number
    title: string
    explanation: string
    example: string
    isLearned: boolean
}

export default function GrammarClient({ initialRules }: { initialRules: GrammarRule[] }) {
    const [rules, setRules] = useState(initialRules)
    const router = useRouter()

    const learnedCount = rules.filter(r => r.isLearned).length
    const totalCount = rules.length
    const progressPercentage = totalCount === 0 ? 0 : (learnedCount / totalCount) * 100

    const handleMarkLearned = async (id: string, currentlyLearned: boolean) => {
        if (currentlyLearned) return // Already learned, do nothing for now

        // Optimistic UI update
        setRules(prev => prev.map(rule =>
            rule.id === id ? { ...rule, isLearned: true } : rule
        ))

        try {
            await updateGrammarProgress(id)
        } catch (error) {
            console.error("Failed to update progress", error)
            // Revert on failure
            setRules(prev => prev.map(rule =>
                rule.id === id ? { ...rule, isLearned: false } : rule
            ))
        }
    }

    if (totalCount === 0) {
        return (
            <div className="card text-center p-12">
                <h2 className="text-xl font-bold mb-2">No grammar rules found!</h2>
                <p className="text-[var(--text-secondary)]">Please ensure the database is seeded.</p>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-6 w-full">
            {/* Progress Bar */}
            <div className="card p-4 mb-2">
                <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-[var(--text-secondary)]">Progress</span>
                    <span className="font-bold text-[var(--primary)]">{learnedCount} / {totalCount} Mastered</span>
                </div>
                <div className="h-2 w-full bg-[var(--border)] rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[var(--primary)] transition-all duration-500"
                        style={{ width: `${progressPercentage}%` }}
                    />
                </div>
            </div>

            {/* Rule List */}
            {rules.map((rule) => {
                const [char, pinyin, meaning] = rule.example.split('|')
                return (
                    <div
                        key={rule.id}
                        className={`card border-l-4 overflow-hidden transition-all duration-300 ${rule.isLearned ? 'border-l-[var(--secondary)] opacity-75' : 'border-l-[var(--primary)]'}`}
                    >
                        <div className="flex items-start justify-between gap-4 mb-4">
                            <div className="flex items-start gap-4">
                                <div className={`p-2 rounded-lg shrink-0 ${rule.isLearned ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30' : 'bg-rose-100 text-rose-600 dark:bg-rose-900/30'}`}>
                                    <Info size={24} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h2 className={`text-xl font-bold ${rule.isLearned ? 'text-[var(--text-secondary)] line-through decoration-2 decoration-emerald-500/30' : ''}`}>{rule.title}</h2>
                                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border)]">
                                            HSK {rule.hskLevel}
                                        </span>
                                    </div>
                                    <p className="text-[var(--text-secondary)] leading-relaxed">
                                        {rule.explanation}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => handleMarkLearned(rule.id, rule.isLearned)}
                                disabled={rule.isLearned}
                                className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${rule.isLearned ? 'bg-emerald-100 text-emerald-700 cursor-default' : 'bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--primary)] hover:text-[var(--primary)] cursor-pointer'}`}
                            >
                                {rule.isLearned ? (
                                    <><CheckCircle2 size={18} /> Mastered</>
                                ) : (
                                    <><Circle size={18} /> Mark Learned</>
                                )}
                            </button>
                        </div>

                        <div className="mt-6 bg-[var(--bg-primary)] p-4 rounded-xl border border-[var(--border)] relative">
                            <div className="absolute top-0 left-4 -translate-y-1/2 bg-[var(--bg-primary)] px-2 text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                                Example
                            </div>
                            <div className="flex flex-col gap-1 mt-2">
                                <p className="text-2xl font-bold text-[var(--primary)]">{char}</p>
                                <p className="text-sm font-medium text-[var(--text-secondary)]">{pinyin}</p>
                                <p className="text-md mt-1">{meaning}</p>
                            </div>
                        </div>
                    </div>
                )
            })}

            {/* Next Lesson Button */}
            {learnedCount === totalCount && totalCount > 0 && (
                <div className="flex justify-center mt-4 mb-8">
                    <button
                        onClick={() => window.location.reload()}
                        className="flex items-center gap-2 px-8 py-3 bg-[var(--primary)] text-white rounded-full shadow-lg hover:bg-[var(--primary-hover)] hover:scale-105 transition-all font-bold"
                    >
                        Next Lesson <ChevronRight size={20} />
                    </button>
                </div>
            )}
        </div>
    )
}
