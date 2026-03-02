'use server'

import { prisma } from '@/lib/db'

export async function updateVocabProgress(wordIds: string[]) {
    // 1. Mark words as learned
    await prisma.vocabulary.updateMany({
        where: { id: { in: wordIds } },
        data: { isLearned: true }
    })

    // 2. Count total learned words
    const totalLearned = await prisma.vocabulary.count({
        where: { isLearned: true }
    })

    // 3. Update UserStats streak and vocab count
    const statsRows = await prisma.userStats.findMany({ take: 1 })
    let stats = statsRows[0]

    const now = new Date()

    if (!stats) {
        stats = await prisma.userStats.create({
            data: { vocabLearned: totalLearned, grammarLearned: 0, currentStreak: 1, lastStudyDate: now }
        })
    } else {
        const last = stats.lastStudyDate ? new Date(stats.lastStudyDate) : null
        let newStreak = stats.currentStreak

        if (last) {
            const lastDate = new Date(last.getFullYear(), last.getMonth(), last.getDate())
            const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate())
            const diffTime = nowDate.getTime() - lastDate.getTime()
            const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24))

            if (diffDays === 1) {
                newStreak += 1
            } else if (diffDays > 1) {
                newStreak = 1
            }
        } else {
            newStreak = 1
        }

        stats = await prisma.userStats.update({
            where: { id: stats.id },
            data: {
                vocabLearned: totalLearned,
                currentStreak: newStreak,
                lastStudyDate: now
            }
        })
    }

    return stats
}

export async function updateGrammarProgress(ruleId: string) {
    // 1. Mark rule as learned
    await prisma.grammarRule.update({
        where: { id: ruleId },
        data: { isLearned: true }
    })

    // 2. Count total learned grammar rules
    const totalLearned = await prisma.grammarRule.count({
        where: { isLearned: true }
    })

    // 3. Update UserStats grammar count (no streak logic for grammar, or just update the date)
    const statsRows = await prisma.userStats.findMany({ take: 1 })
    let stats = statsRows[0]

    const now = new Date()

    if (!stats) {
        stats = await prisma.userStats.create({
            data: { vocabLearned: 0, grammarLearned: totalLearned, currentStreak: 1, lastStudyDate: now }
        })
    } else {
        // Just update grammar count and last study date, don't mess with streak logic here
        // or just apply same streak logic. Let's just update grammar count.
        stats = await prisma.userStats.update({
            where: { id: stats.id },
            data: {
                grammarLearned: totalLearned,
                lastStudyDate: now
            }
        })
    }

    return stats
}

export async function resetAllProgress() {
    // 1. Reset all vocabulary to unlearned
    await prisma.vocabulary.updateMany({
        data: { isLearned: false }
    })

    // 2. Reset all grammar rules to unlearned
    await prisma.grammarRule.updateMany({
        data: { isLearned: false }
    })

    // 3. Reset UserStats streaks and totals
    await prisma.userStats.updateMany({
        data: {
            vocabLearned: 0,
            grammarLearned: 0,
            currentStreak: 0,
            lastStudyDate: null
        }
    })

    return { success: true }
}

export async function advanceToHSK3() {
    // 1. Mark all HSK 1 and 2 vocab as learned
    await prisma.vocabulary.updateMany({
        where: {
            hskLevel: { in: [1, 2] }
        },
        data: { isLearned: true }
    })

    // 2. Mark all HSK 1 and 2 grammar as learned
    await prisma.grammarRule.updateMany({
        where: {
            hskLevel: { in: [1, 2] }
        },
        data: { isLearned: true }
    })

    // 3. Update UserStats purely for tracking (total count won't trigger streaks)
    const vocabCount = await prisma.vocabulary.count({ where: { isLearned: true } })
    const grammarCount = await prisma.grammarRule.count({ where: { isLearned: true } })

    const statsRows = await prisma.userStats.findMany({ take: 1 })
    let stats = statsRows[0]

    if (stats) {
        await prisma.userStats.update({
            where: { id: stats.id },
            data: {
                vocabLearned: vocabCount,
                grammarLearned: grammarCount
            }
        })
    } else {
        await prisma.userStats.create({
            data: {
                vocabLearned: vocabCount,
                grammarLearned: grammarCount,
                currentStreak: 0
            }
        })
    }

    return { success: true }
}
