import PronunciationClient from "./PronunciationClient"
import { prisma } from "@/lib/db"
import { auth } from "@/auth"

export const dynamic = 'force-dynamic'

export default async function PronunciationPage() {
    const session = await auth()
    // Fetch user's currently learned vocabulary to practice
    const vocabToPractice = await prisma.vocabulary.findMany({
        where: {
            isLearned: true,
            ...(session?.user?.id ? { userId: session.user.id } : { userId: null })
        }
    })

    return (
        <div className="max-w-4xl mx-auto pb-24">
            <header className="mb-12">
                <h1 className="page-title">Pronunciation Practice</h1>
                <p className="page-subtitle">Speak aloud and perfect your tones using the Web Speech API.</p>
            </header>

            <PronunciationClient vocabList={vocabToPractice} />
        </div>
    )
}
