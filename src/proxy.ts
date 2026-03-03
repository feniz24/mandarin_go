import { auth } from "@/auth"

// Define paths that do not require authentication
const publicPaths = ["/login", "/api/auth"]

export default auth((req) => {
    const { nextUrl } = req
    const isLoggedIn = !!req.auth

    // Check if the current route is public
    const isPublicPath = publicPaths.some(path =>
        nextUrl.pathname.startsWith(path)
    )

    // If the user is unauthenticated and trying to access a protected route
    if (!isLoggedIn && !isPublicPath) {
        // Redirect them to the login page
        return Response.redirect(new URL("/login", nextUrl))
    }
})

// Optionally configure matcher to explicitly list protected or applied routes
export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
