'use client'

import { useState } from 'react'
import { Volume2, ChevronRight, CheckCircle2, RotateCcw } from 'lucide-react'
import { updateVocabProgress } from '@/app/actions/progress'

type Vocab = {
    id: string
    character: string
    pinyin: string
    meaning: string
}

export default function Flashcards({ vocabList }: { vocabList: Vocab[] }) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isFlipped, setIsFlipped] = useState(false)
    const [completed, setCompleted] = useState(false)

    const currentCard = vocabList[currentIndex]

    const handleNext = async () => {
        setIsFlipped(false)
        if (currentIndex < vocabList.length - 1) {
            setTimeout(() => setCurrentIndex(prev => prev + 1), 150) // wait for flip animation
        } else {
            setCompleted(true)
            await updateVocabProgress(vocabList.map(v => v.id))
        }
    }

    const playAudio = (e: React.MouseEvent) => {
        e.stopPropagation() // Prevent card flip
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(currentCard.character)
            utterance.lang = 'zh-CN' // Set language to Mandarin Chinese
            window.speechSynthesis.speak(utterance)
        } else {
            alert("Text-to-speech is not supported in your browser.")
        }
    }

    const reset = () => {
        setCurrentIndex(0)
        setIsFlipped(false)
        setCompleted(false)
    }

    if (vocabList.length === 0) {
        return (
            <div className="card text-center p-12">
                <h2 className="text-xl font-bold mb-2">No vocabulary found!</h2>
                <p className="text-[var(--text-secondary)]">Please ensure the database is seeded.</p>
            </div>
        )
    }

    if (completed) {
        return (
            <div className="card text-center p-12 glass-panel">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Lesson Complete!</h2>
                <p className="text-[var(--text-secondary)] mb-8">
                    You just reviewed {vocabList.length} words. Keep up the great work!
                </p>
                <button
                    onClick={reset}
                    className="flex items-center gap-2 mx-auto px-6 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-full hover:bg-[var(--border-light)] transition-colors font-medium"
                >
                    <RotateCcw size={18} /> Review Again
                </button>
            </div>
        )
    }

    return (
        <div className="max-w-xl mx-auto flex flex-col items-center">
            {/* Progress Bar */}
            <div className="w-full mb-8">
                <div className="flex justify-between text-sm text-[var(--text-secondary)] mb-2 font-medium">
                    <span>Progress</span>
                    <span>{currentIndex + 1} / {vocabList.length}</span>
                </div>
                <div className="h-2 w-full bg-[var(--border)] rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[var(--primary)] transition-all duration-300"
                        style={{ width: `${((currentIndex + 1) / vocabList.length) * 100}%` }}
                    />
                </div>
            </div>

            {/* Flashcard */}
            <div
                className="relative w-full aspect-[4/3] perspective-1000 cursor-pointer group mb-8"
                onClick={() => setIsFlipped(!isFlipped)}
            >
                <div
                    className={`w-full h-full transition-transform duration-500 preserve-3d relative shadow-lg rounded-2xl ${isFlipped ? 'rotate-y-180' : ''
                        }`}
                >
                    {/* Front */}
                    <div className="absolute inset-0 backface-hidden bg-white dark:bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border)] flex flex-col items-center justify-center p-8">
                        <button
                            onClick={playAudio}
                            className="absolute top-6 right-6 p-3 rounded-full hover:bg-[var(--border-light)] text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors z-10"
                            aria-label="Play pronunciation"
                        >
                            <Volume2 size={24} />
                        </button>
                        <h2 className="text-8xl font-bold text-[var(--primary)] mb-6">
                            {currentCard.character}
                        </h2>
                        <p className="text-[var(--text-secondary)] text-sm font-medium tracking-widest uppercase">
                            Click to reveal
                        </p>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-50 dark:bg-[var(--bg-secondary)] rounded-2xl border border-[var(--primary)] border-opacity-50 flex flex-col items-center justify-center p-8 shadow-[0_0_30px_rgba(244,63,94,0.1)]">
                        <p className="text-3xl font-medium text-[var(--text-secondary)] mb-4">
                            {currentCard.pinyin}
                        </p>
                        <h3 className="text-4xl font-bold font-outfit text-center">
                            {currentCard.meaning}
                        </h3>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="w-full flex gap-4">
                <button
                    onClick={handleNext}
                    className="flex-1 flex items-center justify-center gap-2 h-14 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md"
                >
                    Next Card <ChevronRight size={20} />
                </button>
            </div>
        </div>
    )
}
