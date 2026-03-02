import { prisma } from '@/lib/db'
import GrammarClient from './GrammarClient'

export const dynamic = 'force-dynamic'

export default async function GrammarPage() {
    const grammarRules = await prisma.grammarRule.findMany({
        where: { isLearned: false },
        orderBy: { hskLevel: 'asc' },
        take: 5 // Learn 5 grammar rules per session
    })

    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
            <header className="mb-4">
                <h1 className="page-title">Grammar Guide</h1>
                <p className="page-subtitle">Master sentence structures for HSK 1 and HSK 2.</p>
            </header>

            <GrammarClient initialRules={grammarRules} />
        </div>
    )
}
