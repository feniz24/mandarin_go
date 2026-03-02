'use client'

import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import { Play, RotateCcw } from 'lucide-react'

type Vocab = { id: string; character: string; pinyin: string; meaning: string }

export default function CalligraphyCanvas({ vocabList }: { vocabList: Vocab[] }) {
    const containerRef = useRef<HTMLDivElement>(null)
    const writersRef = useRef<HanziWriter[]>([])
    const [currentIndex, setCurrentIndex] = useState(0)
    const [activeCharIndex, setActiveCharIndex] = useState(0)

    const currentVocab = vocabList[currentIndex]

    useEffect(() => {
        if (!containerRef.current || !currentVocab) return

        // Clear previous instances
        containerRef.current.innerHTML = ''
        writersRef.current = []
        setActiveCharIndex(0)

        // Force strict dimensions for the canvas container based on screen size
        // Divide by number of characters to fit them all, min size 80, max 250
        const chars = Array.from(currentVocab.character)
        const availableWidth = Math.min(window.innerWidth - 64, 400)
        let size = availableWidth / chars.length
        if (size > 250) size = 250
        if (size < 80) size = 80 // minimum legible size

        // Setup flex container
        containerRef.current.className = "flex flex-wrap justify-center gap-2 p-4 rounded-xl overflow-hidden bg-white shadow-inner"

        chars.forEach((char) => {
            const charDiv = document.createElement('div')
            charDiv.className = "border border-dashed border-gray-200"
            containerRef.current!.appendChild(charDiv)

            const writer = HanziWriter.create(charDiv, char, {
                width: size,
                height: size,
                padding: size * 0.1,
                showCharacter: false,
                strokeAnimationSpeed: 1.5,
                delayBetweenStrokes: 100,
                strokeColor: '#f43f5e',
                outlineColor: '#e2e8f0',
                drawingColor: '#10b981',
                drawingWidth: size * 0.1, // Scale drawing width with size
            })

            writersRef.current.push(writer)
        })

        // Auto animate sequentially but add a tiny delay to ensure canvases are painted
        // and HanziWriter has finished its internal SVG coordinate mapping
        if (writersRef.current.length > 0) {

            // Clear any previous ones that might be running from rapid remounts
            if (animationTimeoutRef.current) {
                clearTimeout(animationTimeoutRef.current)
            }

            const animateNext = (index: number) => {
                if (index >= writersRef.current.length) return
                setActiveCharIndex(index)
                writersRef.current[index].animateCharacter({
                    onComplete: () => {
                        animationTimeoutRef.current = setTimeout(() => animateNext(index + 1), 600)
                    }
                })
            }
            // Start the sequence after a slight delay
            animationTimeoutRef.current = setTimeout(() => animateNext(0), 400)
        }

        return () => {
            if (animationTimeoutRef.current) clearTimeout(animationTimeoutRef.current)
        }
    }, [currentVocab])

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % vocabList.length)
    }

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + vocabList.length) % vocabList.length)
    }

    // We need a ref to hold the currently running animation timeout
    // so we can cancel it if the user clicks "Watch" again or changes words
    const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null)

    const handleAnimateAll = () => {
        // Clear any pending timeouts
        if (animationTimeoutRef.current) {
            clearTimeout(animationTimeoutRef.current)
        }

        // Hide all characters first to reset state cleanly
        writersRef.current.forEach(writer => {
            writer.hideCharacter()
        })

        // Run animation sequentially
        const animateNext = (index: number) => {
            if (index >= writersRef.current.length) return // Done

            setActiveCharIndex(index)
            writersRef.current[index].animateCharacter({
                onComplete: () => {
                    animationTimeoutRef.current = setTimeout(() => animateNext(index + 1), 600) // Small pause between characters
                }
            })
        }

        animateNext(0)
    }

    const handlePractice = () => {
        // Start quiz sequence
        const quizNext = (index: number) => {
            if (index >= writersRef.current.length) {
                // Done with all characters
                setTimeout(handleNext, 1000)
                return
            }

            setActiveCharIndex(index)
            writersRef.current[index].quiz({
                onMistake: (info) => {
                    console.warn(`Mistake on char ${index} stroke ${info.strokeNum}`)
                },
                onComplete: () => {
                    // Move to next character after current one is completed successfully
                    setTimeout(() => quizNext(index + 1), 300)
                }
            })
        }

        // Start from first character
        quizNext(0)
    }

    if (vocabList.length === 0) return null

    return (
        <div className="flex flex-col items-center w-full max-w-md mx-auto">
            {/* Header Info */}
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold font-outfit text-[var(--primary)]">{currentVocab.pinyin}</h2>
                <p className="text-[var(--text-secondary)]">{currentVocab.meaning}</p>
            </div>

            {/* Canvas Container */}
            <div className="card glass-panel flex flex-col items-center justify-center mb-8 relative">
                <div ref={containerRef} className="rounded-xl overflow-hidden bg-white shadow-inner" />
            </div>

            {/* Primary Actions */}
            <div className="flex gap-4 mb-6 w-full">
                <button
                    onClick={handleAnimateAll}
                    className="flex-1 flex justify-center items-center gap-2 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl font-medium hover:bg-[var(--border-light)] transition-colors"
                >
                    <Play size={18} /> Watch
                </button>
                <button
                    onClick={handlePractice}
                    className="flex-1 flex justify-center items-center gap-2 py-3 bg-[var(--secondary)] text-white rounded-xl font-medium hover:bg-emerald-600 transition-colors shadow-sm"
                >
                    <RotateCcw size={18} /> Practice
                </button>
            </div>

            {/* Navigation */}
            <div className="flex w-full justify-between mt-4">
                <button
                    onClick={handlePrev}
                    className="text-[var(--text-secondary)] hover:text-[var(--primary)] font-medium transition-colors"
                >
                    &larr; Previous Word
                </button>
                <span className="text-sm text-[var(--text-secondary)]">
                    {currentIndex + 1} of {vocabList.length}
                </span>
                <button
                    onClick={handleNext}
                    className="text-[var(--text-secondary)] hover:text-[var(--primary)] font-medium transition-colors"
                >
                    Next Word &rarr;
                </button>
            </div>
        </div>
    )
}
