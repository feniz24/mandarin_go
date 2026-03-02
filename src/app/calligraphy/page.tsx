import { prisma } from '@/lib/db'
import CalligraphyCanvas from './CalligraphyCanvas'

export const dynamic = 'force-dynamic'

export default async function CalligraphyPage() {
    const vocabList = await prisma.vocabulary.findMany({
        take: 50,
    })

    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
            <header className="mb-4">
                <h1 className="page-title">Stroke Practice</h1>
                <p className="page-subtitle">Master character stroke order with interactive guides.</p>
            </header>

            <div className="w-full">
                <CalligraphyCanvas vocabList={vocabList} />
            </div>
        </div>
    )
}
