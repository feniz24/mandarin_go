'use client'

import { useState } from 'react'
import { BookOpen, GraduationCap, Info } from 'lucide-react'
import Flashcards from '@/app/vocab/Flashcards'

type Vocab = { id: string; character: string; pinyin: string; meaning: string }
type Grammar = { id: string; hskLevel: number; title: string; explanation: string; example: string; isLearned: boolean }

export default function ReviewClient({ learnedVocab, learnedGrammar }: { learnedVocab: Vocab[], learnedGrammar: Grammar[] }) {
    const [activeTab, setActiveTab] = useState<'vocab' | 'grammar'>('vocab')
    const [reviewingVocab, setReviewingVocab] = useState(false)

    return (
        <div className="flex flex-col gap-6 w-full">
            {/* Tabs */}
            <div className="flex bg-[var(--bg-secondary)] p-1 rounded-xl w-fit">
                <button
                    onClick={() => { setActiveTab('vocab'); setReviewingVocab(false) }}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all ${activeTab === 'vocab' ? 'bg-[var(--bg-primary)] text-[var(--primary)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
                >
                    <BookOpen size={18} /> Vocabulary
                </button>
                <button
                    onClick={() => { setActiveTab('grammar'); setReviewingVocab(false) }}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all ${activeTab === 'grammar' ? 'bg-[var(--bg-primary)] text-[var(--primary)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
                >
                    <GraduationCap size={18} /> Grammar
                </button>
            </div>

            {/* Vocab View */}
            {activeTab === 'vocab' && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                    {learnedVocab.length === 0 ? (
                        <div className="card text-center p-12">
                            <h2 className="text-xl font-bold mb-2">No learned vocabulary yet!</h2>
                            <p className="text-[var(--text-secondary)]">Go to the Vocab section and learn some new words first.</p>
                        </div>
                    ) : reviewingVocab ? (
                        <div>
                            <button
                                onClick={() => setReviewingVocab(false)}
                                className="mb-6 text-sm font-bold text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
                            >
                                ← Back to list
                            </button>
                            {/* Flashcards component needs to handle a slightly different completion flow here if desired, 
                            but reusing it directly works for a simple review session! */}
                            <Flashcards vocabList={learnedVocab} />
                        </div>
                    ) : (
                        <div className="flex flex-col gap-6">
                            <div className="card p-6 flex items-center justify-between bg-gradient-to-r from-[var(--bg-primary)] to-[var(--bg-secondary)] border border-[var(--primary)]">
                                <div>
                                    <h2 className="text-2xl font-bold mb-1">You know {learnedVocab.length} words!</h2>
                                    <p className="text-[var(--text-secondary)]">Test your memory with an interactive flashcard review session.</p>
                                </div>
                                <button
                                    onClick={() => setReviewingVocab(true)}
                                    className="px-6 py-3 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-bold rounded-xl transition-all hover:scale-[1.02] shadow-md shrink-0"
                                >
                                    Start Review Session
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {learnedVocab.map(v => (
                                    <div key={v.id} className="card p-4 hover:border-[var(--secondary)] transition-colors flex flex-col items-center justify-center text-center">
                                        <p className="text-4xl font-bold text-[var(--primary)] mb-2">{v.character}</p>
                                        <p className="text-sm font-medium text-[var(--text-secondary)] mb-1">{v.pinyin}</p>
                                        <p className="font-medium">{v.meaning}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Grammar View */}
            {activeTab === 'grammar' && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 flex flex-col gap-6">
                    {learnedGrammar.length === 0 ? (
                        <div className="card text-center p-12">
                            <h2 className="text-xl font-bold mb-2">No mastered grammar rules yet!</h2>
                            <p className="text-[var(--text-secondary)]">Go to the Grammar section and study some rules first.</p>
                        </div>
                    ) : (
                        learnedGrammar.map((rule) => {
                            const [char, pinyin, meaning] = rule.example.split('|')
                            return (
                                <div key={rule.id} className="card border-l-4 border-l-[var(--secondary)] overflow-hidden transition-all duration-300">
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className="bg-emerald-100 text-emerald-600 p-2 rounded-lg shrink-0 dark:bg-emerald-900/30">
                                            <Info size={24} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <h2 className="text-xl font-bold">{rule.title}</h2>
                                                <span className="px-2 py-0.5 rounded text-xs font-bold bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border)]">
                                                    HSK {rule.hskLevel}
                                                </span>
                                                <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 ml-auto flex items-center gap-1">
                                                    Mastered
                                                </span>
                                            </div>
                                            <p className="text-[var(--text-secondary)] leading-relaxed">
                                                {rule.explanation}
                                            </p>
                                        </div>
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
                        })
                    )}
                </div>
            )}

        </div>
    )
}
