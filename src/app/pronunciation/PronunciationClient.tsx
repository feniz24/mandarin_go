'use client'

import { useState, useEffect, useCallback } from 'react'
import { Mic, MicOff, CheckCircle2, XCircle, RefreshCw } from 'lucide-react'

// Type definitions for Web Speech API since standard TS DOM Lib doesn't include it fully yet
declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

type Vocab = {
    id: string
    character: string
    pinyin: string
    meaning: string
}

export default function PronunciationClient({ vocabList }: { vocabList: Vocab[] }) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isListening, setIsListening] = useState(false)
    const [transcript, setTranscript] = useState('')
    const [feedback, setFeedback] = useState<'match' | 'mismatch' | 'idle'>('idle')
    const [recognition, setRecognition] = useState<any>(null)

    // Initialize SpeechRecognition safely
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

            if (SpeechRecognition) {
                const rec = new SpeechRecognition();
                rec.continuous = false;
                rec.interimResults = false;
                rec.lang = 'zh-CN'; // Force Mandarin Chinese 

                rec.onstart = () => setIsListening(true);

                rec.onresult = (event: any) => {
                    const current = event.resultIndex;
                    const result = event.results[current][0].transcript;
                    setTranscript(result);
                    checkPronunciation(result);
                };

                rec.onerror = (event: any) => {
                    console.error("Speech recognition error", event.error);
                    setTranscript("Error: " + event.error);
                    setIsListening(false);
                };

                rec.onend = () => setIsListening(false);

                setRecognition(rec);

                return () => {
                    try { rec.abort() } catch (e) { }
                }
            }
        }
    }, [currentIndex])

    const currentWord = vocabList[currentIndex]

    const toggleListening = () => {
        if (!recognition) return alert("Your browser doesn't support Speech Recognition. Try Chrome.")

        if (isListening) {
            try { recognition.stop() } catch (e) { }
        } else {
            setTranscript('')
            setFeedback('idle')
            try { recognition.start() } catch (e) { console.error(e) }
        }
    }

    const checkPronunciation = useCallback((spokenText: string) => {
        if (!currentWord) return

        // Very simple string matching (ideally you'd use a fuzzy match or Pinyin comparor)
        // By stripping punctuation and whitespace
        const cleanSpoken = spokenText.replace(/[.,。，！？\s]/g, '')
        const match = cleanSpoken.includes(currentWord.character)

        if (match) {
            setFeedback('match')
            // Play a success sound or auto-advance
            setTimeout(() => {
                if (currentIndex < vocabList.length - 1) {
                    setCurrentIndex(prev => prev + 1)
                    setFeedback('idle')
                    setTranscript('')
                }
            }, 1500)
        } else {
            setFeedback('mismatch')
        }
    }, [currentWord, currentIndex, vocabList.length])

    const handleSkip = () => {
        if (currentIndex < vocabList.length - 1) {
            setCurrentIndex(prev => prev + 1)
            setFeedback('idle')
            setTranscript('')
        }
    }

    if (!vocabList || vocabList.length === 0) {
        return (
            <div className="card text-center p-12">
                <h2 className="text-xl font-bold mb-2">No learned vocabulary yet!</h2>
                <p className="text-[var(--text-secondary)]">Complete some flashcards first before practicing pronunciation.</p>
            </div>
        )
    }

    return (
        <div className="card glass-panel max-w-xl mx-auto p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--primary)]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="mb-4 flex justify-between text-sm font-bold text-[var(--text-secondary)]">
                <span>Practicing</span>
                <span>{currentIndex + 1} / {vocabList.length}</span>
            </div>

            <h2 className="text-8xl font-bold text-[var(--primary)] mb-6 py-6 border-b border-[var(--border)]">
                {currentWord.character}
            </h2>

            <p className="text-2xl text-[var(--text-secondary)] font-medium mb-2">
                {currentWord.pinyin}
            </p>
            <p className="text-lg text-[var(--text-secondary)] mb-12">
                {currentWord.meaning}
            </p>

            <button
                onClick={toggleListening}
                className={`w-32 h-32 mx-auto rounded-full flex flex-col items-center justify-center gap-2 transition-all shadow-xl
                    ${isListening
                        ? 'bg-rose-500 text-white animate-pulse scale-105 shadow-rose-500/30'
                        : 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300 hover:bg-indigo-200 hover:scale-105'
                    }
                `}
            >
                {isListening ? <Mic size={40} /> : <MicOff size={40} />}
                <span className="font-bold text-sm tracking-widest uppercase">
                    {isListening ? 'Listening...' : 'Tap & Speak'}
                </span>
            </button>

            {/* Feedback Canvas */}
            <div className="mt-8 h-24 flex flex-col items-center justify-center">
                {transcript && (
                    <p className="text-xl font-medium mb-3">You said: <span className="font-bold">"{transcript}"</span></p>
                )}

                {feedback === 'match' && (
                    <div className="text-emerald-500 flex items-center gap-2 text-lg font-bold animate-in zoom-in duration-300">
                        <CheckCircle2 size={24} /> Perfect Pronunciation!
                    </div>
                )}

                {feedback === 'mismatch' && (
                    <div className="text-rose-500 flex items-center gap-2 text-lg font-bold animate-in zoom-in duration-300">
                        <XCircle size={24} /> Try again...
                    </div>
                )}
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border)] flex justify-end gap-4">
                <button
                    onClick={handleSkip}
                    className="flex items-center gap-2 px-6 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-full hover:bg-[var(--border-light)] transition-colors font-bold text-sm"
                >
                    Skip Word <RefreshCw size={16} />
                </button>
            </div>
        </div>
    )
}
