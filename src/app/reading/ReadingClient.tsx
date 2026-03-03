'use client'

import { useState } from 'react'
import { BookOpen, ChevronLeft } from 'lucide-react'

type Story = {
    id: string
    title: string
    contentHanzi: string
    contentPinyin: string
    translation: string
    hskLevel: number
}

export default function ReadingClient({ stories }: { stories: Story[] }) {
    const [selectedStory, setSelectedStory] = useState<Story | null>(null)
    const [activeLine, setActiveLine] = useState<number | null>(null)
    const [selectedLevel, setSelectedLevel] = useState<'All' | 1 | 2 | 3>('All')

    const filteredStories = stories.filter(s => selectedLevel === 'All' ? true : s.hskLevel === selectedLevel)

    if (stories.length === 0) {
        return (
            <div className="card text-center p-12">
                <h2 className="text-xl font-bold mb-2">No stories available!</h2>
                <p className="text-[var(--text-secondary)]">Content will be unlocked as you progress.</p>
            </div>
        )
    }

    if (!selectedStory) {
        return (
            <div className="space-y-8">
                {/* Level Filters */}
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                    {['All', 1, 2, 3].map((level) => (
                        <button
                            key={level}
                            onClick={() => setSelectedLevel(level as 'All' | 1 | 2 | 3)}
                            className={`px-6 py-2 rounded-full font-bold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--primary)] ${selectedLevel === level
                                    ? 'bg-[var(--primary)] text-white shadow-md shadow-[var(--primary)]/30 scale-105'
                                    : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--border)]'
                                }`}
                        >
                            {level === 'All' ? 'All Levels' : `HSK ${level}`}
                        </button>
                    ))}
                </div>

                {filteredStories.length === 0 ? (
                    <div className="text-center py-12 text-[var(--text-secondary)] italic">
                        No stories found for this level.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredStories.map(story => (
                            <div
                                key={story.id}
                                onClick={() => setSelectedStory(story)}
                                className="card glass-panel cursor-pointer group hover:scale-[1.02] hover:shadow-xl hover:shadow-[var(--primary)]/10 transition-all border border-[var(--border)]"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-xl group-hover:bg-[var(--primary)] group-hover:text-white transition-colors">
                                        <BookOpen size={24} />
                                    </div>
                                    <span className="px-3 py-1 bg-[var(--bg-secondary)] rounded-full text-xs font-bold text-[var(--text-secondary)]">
                                        HSK {story.hskLevel}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold mb-2 font-outfit">{story.title}</h3>
                                <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
                                    {story.translation}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        )
    }

    // Split paragraphs based on DB newline format
    const hanziLines = selectedStory.contentHanzi.split('\n').filter(l => l.trim() !== '')
    const pinyinLines = selectedStory.contentPinyin.split('\n').filter(l => l.trim() !== '')

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button
                onClick={() => setSelectedStory(null)}
                className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors mb-6 font-medium"
            >
                <ChevronLeft size={20} /> Back to Library
            </button>

            <div className="card glass-panel p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--primary)]/5 rounded-full blur-3xl" />

                <div className="mb-10 text-center relative z-10 border-b border-[var(--border)] pb-8">
                    <span className="inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-bold mb-4">
                        HSK {selectedStory.hskLevel} Reading Module
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold font-outfit text-[var(--primary)] mb-4">
                        {selectedStory.title}
                    </h1>
                </div>

                <div className="space-y-8 relative z-10">
                    {hanziLines.map((line, index) => (
                        <div
                            key={index}
                            className={`p-6 rounded-2xl transition-all cursor-pointer border ${activeLine === index
                                ? 'bg-[var(--bg-secondary)] border-[var(--primary)]/30 shadow-md'
                                : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 border-transparent'
                                }`}
                            onClick={() => setActiveLine(activeLine === index ? null : index)}
                        >
                            <div className="flex justify-between items-start gap-4">
                                <div>
                                    <p className="text-3xl font-bold leading-loose tracking-wide text-slate-800 dark:text-slate-100 mb-2">
                                        {line}
                                    </p>

                                    <div className={`grid transition-all duration-300 ${activeLine === index ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
                                        <div className="overflow-hidden space-y-2">
                                            <p className="text-xl text-[var(--primary)] font-medium">
                                                {pinyinLines[index] || ''}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t border-[var(--border)] relative z-10">
                    <h3 className="text-lg font-bold mb-4 text-[var(--text-secondary)]">Full Translation</h3>
                    <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 bg-[var(--bg-secondary)]/50 p-6 rounded-2xl italic border border-[var(--border)]">
                        {selectedStory.translation}
                    </p>
                </div>
            </div>
        </div>
    )
}
