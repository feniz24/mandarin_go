import { prisma } from '@/lib/db'
import Flashcards from './Flashcards'

export const dynamic = 'force-dynamic'

export default async function VocabPage() {
    const vocabList = await prisma.vocabulary.findMany({
        where: { isLearned: false },
        orderBy: { hskLevel: 'asc' },
        take: 30, // Learn 30 words per session
    })

    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
            <header className="mb-4">
                <h1 className="page-title">Vocabulary Practice</h1>
                <p className="page-subtitle">Learn and review HSK 1 vocabulary words.</p>
            </header>

            <div className="w-full">
                <Flashcards vocabList={vocabList} />
            </div>
        </div>
    )
}
