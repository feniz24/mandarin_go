'use server'

import { prisma } from '@/lib/db'
import { auth } from '@/auth'

// Calculate level based on XP formula (Every 100 XP = 1 Level)
const calculateLevel = (xp: number) => Math.floor(xp / 100) + 1

export async function updateVocabProgress(results: { id: string, correct: boolean }[], userId?: string) {
    const finalUserId = userId || (await auth())?.user?.id || null
    // 1. Process SRS updates for each word
    const now = new Date()
    let xpGained = 0

    for (const result of results) {
        const word = await prisma.vocabulary.findUnique({ where: { id: result.id } })
        if (!word) continue

        let newRepetitions = word.repetitions
        let newInterval = word.interval
        let newEaseFactor = word.easeFactor

        // SuperMemo-2 logic adaptation
        if (result.correct) {
            newRepetitions += 1
            xpGained += 10 // Gain 10 XP for correct answers

            if (newRepetitions === 1) {
                newInterval = 1
            } else if (newRepetitions === 2) {
                newInterval = 6
            } else {
                newInterval = Math.round(newInterval * newEaseFactor)
            }
            // Quality is assumed to be 4 (good) for correct answers in this simplified model
            newEaseFactor = newEaseFactor + (0.1 - (5 - 4) * (0.08 + (5 - 4) * 0.02))
        } else {
            newRepetitions = 0
            newInterval = 1
            // Quality is assumed to be 2 (incorrect, but remembered later)
            newEaseFactor = newEaseFactor + (0.1 - (5 - 2) * (0.08 + (5 - 2) * 0.02))
        }

        if (newEaseFactor < 1.3) newEaseFactor = 1.3

        const nextReviewDate = new Date(now)
        nextReviewDate.setDate(nextReviewDate.getDate() + newInterval)

        await prisma.vocabulary.update({
            where: { id: result.id },
            data: {
                isLearned: true,
                repetitions: newRepetitions,
                interval: newInterval,
                easeFactor: newEaseFactor,
                nextReviewDate: nextReviewDate,
                userId: finalUserId // Tie to user if provided
            }
        })
    }

    // 2. Count total learned words (for this user if available)
    const totalLearned = await prisma.vocabulary.count({
        where: { isLearned: true, ...(finalUserId ? { userId: finalUserId } : {}) }
    })

    // 3. Update UserStats streak and vocab count
    const statsQuery = finalUserId ? { userId: finalUserId } : { userId: null }
    const statsRows = await prisma.userStats.findMany({ where: statsQuery, take: 1 })
    let stats = statsRows[0]

    const statsNow = new Date()

    if (!stats) {
        stats = await prisma.userStats.create({
            data: {
                vocabLearned: totalLearned,
                grammarLearned: 0,
                currentStreak: 1,
                lastStudyDate: statsNow,
                xp: xpGained,
                level: calculateLevel(xpGained),
                userId: finalUserId
            }
        })
    } else {
        const last = stats.lastStudyDate ? new Date(stats.lastStudyDate) : null
        let newStreak = stats.currentStreak
        const newXp = stats.xp + xpGained

        if (last) {
            const lastDate = new Date(last.getFullYear(), last.getMonth(), last.getDate())
            const nowDate = new Date(statsNow.getFullYear(), statsNow.getMonth(), statsNow.getDate())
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
                lastStudyDate: statsNow,
                xp: newXp,
                level: calculateLevel(newXp)
            }
        })
    }

    return stats
}

export async function updateGrammarProgress(ruleId: string, userId?: string) {
    const finalUserId = userId || (await auth())?.user?.id || null
    // 1. Mark rule as learned
    await prisma.grammarRule.update({
        where: { id: ruleId },
        data: {
            isLearned: true,
            userId: finalUserId
        }
    })

    // 2. Count total learned grammar rules
    const totalLearned = await prisma.grammarRule.count({
        where: { isLearned: true, ...(finalUserId ? { userId: finalUserId } : {}) }
    })

    // 3. Update UserStats grammar count & XP (+50 XP for grammar rules)
    const statsQuery = finalUserId ? { userId: finalUserId } : { userId: null }
    const statsRows = await prisma.userStats.findMany({ where: statsQuery, take: 1 })
    let stats = statsRows[0]

    const now = new Date()

    if (!stats) {
        stats = await prisma.userStats.create({
            data: {
                vocabLearned: 0,
                grammarLearned: totalLearned,
                currentStreak: 1,
                lastStudyDate: now,
                xp: 50,
                level: calculateLevel(50),
                userId: finalUserId
            }
        })
    } else {
        const newXp = stats.xp + 50
        stats = await prisma.userStats.update({
            where: { id: stats.id },
            data: {
                grammarLearned: totalLearned,
                lastStudyDate: now,
                xp: newXp,
                level: calculateLevel(newXp)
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

export async function awardQuizXP(score: number, userId?: string) {
    if (score <= 0) return { success: false }

    const finalUserId = userId || (await auth())?.user?.id || null
    const statsQuery = finalUserId ? { userId: finalUserId } : { userId: null }
    const statsRows = await prisma.userStats.findMany({ where: statsQuery, take: 1 })
    let stats = statsRows[0]

    if (stats) {
        const newXp = stats.xp + score
        await prisma.userStats.update({
            where: { id: stats.id },
            data: {
                xp: newXp,
                level: calculateLevel(newXp)
            }
        })
        return { success: true, newXp, newLevel: calculateLevel(newXp) }
    }

    // Edge case: user hasn't studied vocab or grammar but took a quiz
    const now = new Date()
    stats = await prisma.userStats.create({
        data: {
            vocabLearned: 0,
            grammarLearned: 0,
            currentStreak: 1,
            lastStudyDate: now,
            xp: score,
            level: calculateLevel(score),
            userId: finalUserId
        }
    })

    return { success: true, newXp: stats.xp, newLevel: stats.level }
}
