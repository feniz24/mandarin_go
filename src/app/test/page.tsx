import { prisma } from "@/lib/db"
import { auth } from "@/auth"
import QuizClient from "./QuizClient"

export const dynamic = 'force-dynamic'

export default async function TestPage() {
    const session = await auth()

    // Fetch all learned vocabulary for this user to generate tests
    const learnedVocab = await prisma.vocabulary.findMany({
        where: {
            isLearned: true,
            ...(session?.user?.id ? { userId: session.user.id } : { userId: null })
        }
    })

    return (
        <div className="max-w-4xl mx-auto pb-24">
            <header className="mb-12">
                <h1 className="page-title">Knowledge Quizzes</h1>
                <p className="page-subtitle">Test your memory and earn bonus XP by completing dynamic challenges.</p>
            </header>

            <QuizClient vocabList={learnedVocab} userId={session?.user?.id} />
        </div>
    )
}
