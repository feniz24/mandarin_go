import { prisma } from "@/lib/db"
import ReadingClient from "./ReadingClient"

export const dynamic = 'force-dynamic'

export default async function ReadingPage() {
    // Fetch stories grouped by HSK level (For now we just grab them all)
    const stories = await prisma.story.findMany({
        orderBy: {
            hskLevel: 'asc'
        }
    })

    return (
        <div className="max-w-4xl mx-auto pb-24">
            <header className="mb-12">
                <h1 className="page-title">Reading Practice</h1>
                <p className="page-subtitle">Immerse yourself in Chinese short stories tailored to your level.</p>
            </header>

            <ReadingClient stories={stories} />
        </div>
    )
}
