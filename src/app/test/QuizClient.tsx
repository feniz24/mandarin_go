'use client'

import { useState, useMemo } from 'react'
import { CheckCircle2, XCircle, RotateCcw, Trophy, ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { awardQuizXP } from '@/app/actions/progress'

type Vocab = {
    id: string
    character: string
    pinyin: string
    meaning: string
}

type Question = {
    vocab: Vocab
    options: string[]
    correctAnswer: string
}

export default function QuizClient({ vocabList, userId }: { vocabList: Vocab[], userId?: string }) {
    const [started, setStarted] = useState(false)
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
    const [score, setScore] = useState(0)
    const [finished, setFinished] = useState(false)
    const router = useRouter()

    // Generate 10 random questions from the user's learned vocab
    const questions: Question[] = useMemo(() => {
        if (vocabList.length < 4) return [] // Need at least 4 words for multiple choice

        const shuffledVocab = [...vocabList].sort(() => 0.5 - Math.random())
        const selectedForQuiz = shuffledVocab.slice(0, Math.min(10, vocabList.length))

        return selectedForQuiz.map(word => {
            // Pick 3 random distractors
            const distractors = vocabList
                .filter(v => v.id !== word.id)
                .sort(() => 0.5 - Math.random())
                .slice(0, 3)
                .map(v => v.meaning)

            // Combine and shuffle options
            const options = [word.meaning, ...distractors].sort(() => 0.5 - Math.random())

            return {
                vocab: word,
                correctAnswer: word.meaning,
                options
            }
        })
    }, [vocabList])

    if (vocabList.length < 4) {
        return (
            <div className="card text-center p-12">
                <h2 className="text-xl font-bold mb-2">Not enough vocabulary learned!</h2>
                <p className="text-[var(--text-secondary)] mb-6">
                    You need to learn at least 4 words to generate a multiple-choice quiz. Current count: {vocabList.length}
                </p>
                <button onClick={() => router.push('/vocab')} className="px-6 py-3 bg-[var(--primary)] text-white rounded-full font-bold">
                    Learn New Words
                </button>
            </div>
        )
    }

    if (!started) {
        return (
            <div className="card glass-panel text-center p-12 max-w-lg mx-auto">
                <div className="w-20 h-20 bg-indigo-100 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Trophy size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-4 font-outfit">Ready for a challenge?</h2>
                <p className="text-[var(--text-secondary)] mb-8">
                    You will be presented with a character sequence. Choose the correct English translation.
                    Completing this quiz accurately yields up to 100 XP!
                </p>
                <button
                    onClick={() => setStarted(true)}
                    className="w-full py-4 bg-[var(--primary)] text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:bg-[var(--primary-hover)] transition-all hover:scale-[1.02]"
                >
                    Start Quiz ({questions.length} Questions) <ArrowRight className="inline-block ml-2 mb-1" size={18} />
                </button>
            </div>
        )
    }

    const currentQ = questions[currentQuestionIndex]

    const handleAnswer = (answer: string) => {
        if (selectedAnswer) return // Prevent multiple clicks

        setSelectedAnswer(answer)
        const isCorrect = answer === currentQ.correctAnswer

        let currentScore = score
        if (isCorrect) {
            currentScore += 10
            setScore(currentScore)
        }

        setTimeout(async () => {
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1)
                setSelectedAnswer(null)
            } else {
                setFinished(true)
                if (currentScore > 0) {
                    await awardQuizXP(currentScore, userId)
                }
            }
        }, 1500)
    }

    if (finished) {
        return (
            <div className="card glass-panel text-center p-12 max-w-lg mx-auto">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-100 to-amber-200 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-500/20">
                    <Trophy size={48} />
                </div>
                <h2 className="text-4xl font-bold mb-2 font-outfit">Quiz Complete!</h2>
                <p className="text-2xl font-bold text-[var(--primary)] mb-8">
                    Score: {score} / {questions.length * 10}
                </p>
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => router.push('/')}
                        className="px-6 py-3 bg-[var(--bg-secondary)] font-bold border border-[var(--border)] rounded-full hover:bg-[var(--border-light)] transition-all"
                    >
                        Detailed Stats
                    </button>
                    <button
                        onClick={() => {
                            setStarted(false)
                            setCurrentQuestionIndex(0)
                            setScore(0)
                            setFinished(false)
                            setSelectedAnswer(null)
                        }}
                        className="px-6 py-3 bg-[var(--primary)] text-white font-bold rounded-full hover:bg-[var(--primary-hover)] transition-all shadow-md flex gap-2 items-center"
                    >
                        <RotateCcw size={18} /> Play Again
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-xl mx-auto">
            <div className="mb-8 flex justify-between items-center text-sm font-bold text-[var(--text-secondary)]">
                <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
                <span className="text-[var(--primary)] flex items-center gap-1"><Trophy size={14} /> {score} XP Base</span>
            </div>

            <div className="card glass-panel relative overflow-hidden p-8 text-center border-[var(--primary)] border-t-4">
                <p className="text-[var(--text-secondary)] font-medium mb-2 uppercase tracking-widest text-sm">
                    Translate This
                </p>
                <h2 className="text-7xl font-bold text-slate-800 dark:text-slate-100 mb-6 py-8">
                    {currentQ.vocab.character}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentQ.options.map(option => {
                        const isSelected = selectedAnswer === option
                        const isCorrect = option === currentQ.correctAnswer
                        const showCorrect = selectedAnswer && isCorrect
                        const showIncorrect = isSelected && !isCorrect

                        let btnStyle = "bg-white dark:bg-slate-800 border-[var(--border)] hover:border-[var(--primary)] text-slate-700 dark:text-slate-300"
                        if (showCorrect) btnStyle = "bg-emerald-100 border-emerald-500 text-emerald-700 font-bold"
                        if (showIncorrect) btnStyle = "bg-rose-100 border-rose-500 text-rose-700"

                        return (
                            <button
                                key={option}
                                onClick={() => handleAnswer(option)}
                                disabled={selectedAnswer !== null}
                                className={`text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center shadow-sm disabled:cursor-not-allowed ${btnStyle}`}
                            >
                                <span className="font-medium text-lg">{option}</span>
                                {showCorrect && <CheckCircle2 className="text-emerald-600" size={20} />}
                                {showIncorrect && <XCircle className="text-rose-600" size={20} />}
                            </button>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
