import { prisma } from '@/lib/db'
import ReviewClient from './ReviewClient'

export const dynamic = 'force-dynamic'

export default async function ReviewPage() {
    // Fetch all learned vocabulary
    const learnedVocab = await prisma.vocabulary.findMany({
        where: { isLearned: true },
        orderBy: { updatedAt: 'desc' }
    })

    // Fetch all learned grammar rules
    const learnedGrammar = await prisma.grammarRule.findMany({
        where: { isLearned: true },
        orderBy: { hskLevel: 'asc' }
    })

    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full">
            <header className="mb-4">
                <h1 className="page-title">Review Mode</h1>
                <p className="page-subtitle">Revisit your mastered vocabulary and grammar rules to solidify your memory.</p>
            </header>

            <ReviewClient learnedVocab={learnedVocab} learnedGrammar={learnedGrammar} />
        </div>
    )
}
