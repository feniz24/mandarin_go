import { prisma } from '@/lib/db'
import { Flame, Star, Quote, ArrowRight, Book } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

async function getDashboardData() {
  // Fetch a random culture tip and daily sentence
  // In a real app we might base this on the actual date
  const [tips, sentences, statsRows] = await Promise.all([
    prisma.cultureTip.findMany(),
    prisma.dailySentence.findMany(),
    prisma.userStats.findMany({ take: 1 })
  ])

  const tip = tips[Math.floor(Math.random() * tips.length)]
  const sentence = sentences[Math.floor(Math.random() * sentences.length)]

  // Create default stats if none exist
  let stats = statsRows[0]
  if (!stats) {
    stats = await prisma.userStats.create({
      data: { vocabLearned: 0, grammarLearned: 0, currentStreak: 0 }
    })
  }

  return { tip, sentence, stats }
}

export default async function Dashboard() {
  const { tip, sentence, stats } = await getDashboardData()

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="page-title">Welcome back!</h1>
        <p className="page-subtitle">Here's your learning progress for today.</p>
      </header>

      {/* Stats Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full">
            <Flame size={28} />
          </div>
          <div>
            <p className="text-sm text-[var(--text-secondary)] font-medium">Current Streak</p>
            <p className="text-2xl font-bold font-outfit">{stats.currentStreak} Days</p>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full">
            <Star size={28} />
          </div>
          <div>
            <p className="text-sm text-[var(--text-secondary)] font-medium">Vocab Learned</p>
            <p className="text-2xl font-bold font-outfit">{stats.vocabLearned} <span className="text-sm text-[var(--text-secondary)] font-normal">/ 300</span></p>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full">
            <Book size={28} />
          </div>
          <div>
            <p className="text-sm text-[var(--text-secondary)] font-medium">Grammar Rules</p>
            <p className="text-2xl font-bold font-outfit">{stats.grammarLearned}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Sentence */}
        {sentence && (
          <div className="card relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Quote size={80} />
            </div>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              Daily Sentence
            </h2>
            <div className="mb-6 z-10 relative">
              <p className="text-4xl font-bold text-[var(--primary)] mb-2 tracking-wide">
                {sentence.character}
              </p>
              <p className="text-lg text-[var(--text-secondary)] mb-1 font-medium">
                {sentence.pinyin}
              </p>
              <p className="text-md text-[var(--text-primary)]">
                {sentence.meaning}
              </p>
            </div>
            <Link href="/vocab" className="inline-flex items-center gap-2 text-[var(--primary)] font-semibold hover:text-[var(--primary-hover)] transition-colors">
              Practice Now <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {/* Culture Tip */}
        {tip && (
          <div className="card bg-gradient-to-br from-[var(--bg-secondary)] to-emerald-50 dark:to-emerald-900/10">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              Culture Tip: {tip.title}
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {tip.content}
            </p>
          </div>
        )}
      </div>

      {/* Quick Start Action */}
      <div className="card glass-panel bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] text-white border-none mt-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Ready for your daily lesson?</h2>
            <p className="text-white/80 max-w-lg">
              Continue where you left off. Today we will focus on HSK 1 vocabulary review and basic sentence structures.
            </p>
          </div>
          <Link href="/vocab" className="px-8 py-3 bg-white text-[var(--primary)] rounded-full font-bold hover:shadow-lg hover:scale-105 transition-all text-center min-w-[160px]">
            Start Lesson
          </Link>
        </div>
      </div>
    </div>
  )
}
