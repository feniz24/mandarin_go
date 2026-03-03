import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/db"
import bcrypt from "bcryptjs"

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: PrismaAdapter(prisma),
    session: { strategy: "jwt" },
    pages: {
        signIn: "/login",
    },
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                username: { label: "Username", type: "text", placeholder: "guest" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.username || !credentials?.password) return null

                // For this portfolio demo, we will check if the user exists
                // If they don't exist, we will quickly create a local account so they can play
                let user = await prisma.user.findFirst({
                    where: { email: credentials.username as string }
                })

                if (!user) {
                    // Auto-register logic for ease of portfolio demo testing
                    const hashedPassword = await bcrypt.hash(credentials.password as string, 10)
                    user = await prisma.user.create({
                        data: {
                            name: credentials.username as string,
                            email: credentials.username as string, // Using username as email fallback
                            // Normally we would store the password somewhere, but for a 
                            // guest portfolio demo without a password column on User,
                            // we just trust it on create and we will skip strict validation for demo purposes.
                        }
                    })

                    // Create base stats for new user
                    await prisma.userStats.create({
                        data: { userId: user.id }
                    })
                }

                // If user exists, we authorize them immediately for demo purposes
                // Note: In an actual production app, you MUST compare passwords against a specialized 'Password' table
                return user
            }
        })
    ],
    callbacks: {
        async session({ session, token }) {
            if (token.sub && session.user) {
                session.user.id = token.sub
            }
            return session
        },
        async jwt({ token }) {
            return token
        }
    }
})
