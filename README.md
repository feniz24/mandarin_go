# Mandarin Go 🐉

A modern, comprehensive web application designed to help users master Chinese (Mandarin) starting from HSK 1 all the way through HSK 3. Built with Next.js, React, Prisma, and Tailwind CSS.

## ✨ Features

- **Vocabulary Learning**: Interactive flashcards with Pinyin, Chinese characters, and English definitions. Track what you've learned.
- **Spaced Repetition System (SRS)**: Built-in SuperMemo-2 algorithm that prioritizes decaying knowledge and optimally schedules your vocabulary reviews.
- **Gamification**: Earn XP for correctly answering flashcards and completing grammar rules. Level up your Scholar rank on the dynamic dashboard.
- **Reading Comprehension**: A library of 75 interactive short stories categorized by HSK 1-3. Includes interactive TTS audio and Pinyin/Translation toggles.
- **Speech Recognition Practice**: Use your microphone to practice native pronunciation. The app uses the native browser Web Speech API to grade your tone accuracy in real-time.
- **Multiple Choice Quizzes**: Dynamic 4-choice tests generated from your mastered vocabulary dictionary to reward bonus XP.
- **Grammar Lessons**: Structured grammar rules and sentence patterns mapping directly to HSK levels.
- **Stroke Order Calligraphy**: Interactive drawing canvas powered by `hanzi-writer`. Watch characters draw themselves sequentially, or practice writing them stroke-by-stroke with built-in mistake detection.
- **Comprehensive Review Mode**: Unified interface to re-test known vocabulary and brush up on mastered grammar rules. 
- **Daily Dashboard**: Dynamic dashboard providing daily sentences, cultural tips, and progress statistics (current streak, total vocabulary learned, etc).
- **Settings & Utilities**: Options to entirely reset local progress or fast-track directly to HSK 3 content.

## 🚀 Tech Stack

- **Framework**: Next.js (App Router)
- **Authentication**: NextAuth.js (Credentials Provider)
- **Styling**: Tailwind CSS & custom Vanilla CSS for glassmorphism aesthetics.
- **Icons**: Lucide React
- **Database**: SQLite (via Prisma ORM)
- **Calligraphy**: Hanzi Writer (`hanzi-writer`)
- **Web APIs**: Native Web Speech API for TTS and Speech Recognition

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/mandarin-go.git
   cd mandarin-go
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Setup the Prisma SQLite Database:
   ```bash
   # Push the schema to create the local dev.db file
   npx prisma db push
   
   # Seed the database with HSK 1, 2, and 3 content, plus daily sentences
   npx tsx prisma/seed.ts
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄️ Database Structure

The local SQLite database tracks:
- **Auth**: `User`, `Account`, `Session`, `VerificationToken` (NextAuth schema)
- **Content**: 
  - `Vocabulary` (Character, Pinyin, Meaning, HSK Level, SRS intervals, learned status)
  - `GrammarRule` (Title, Explanation, Example sentence, HSK Level, learned status)
  - `Story` (Interactive reading texts by HSK level)
  - `DailySentence` & `CultureTip`
- **User Progress**: `UserStats` (Vocab learned, grammar learned, XP, level, current streak dates) linked to `User` accounts.

## 🎨 UI/UX Highlights

Mandarin Go was built with a vibrant, welcoming aesthetic. It features heavy use of modern web design principles including smooth micro-animations, color-coordinated curriculum blocks, rounded borders, and a custom `outfit` font stack.

## 🤝 Contributing

Pull requests are welcome! If you're hoping to add HSK 4-6 curriculums, please update the `prisma/seed.ts` file accordingly and submit a PR!
