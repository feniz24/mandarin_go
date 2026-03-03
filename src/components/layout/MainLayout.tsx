'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, CheckSquare, GraduationCap, Home, MoreHorizontal, Book, Puzzle } from 'lucide-react'
import { useState } from 'react'
import SettingsModal from './SettingsModal'

const navItems = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Vocab', href: '/vocab', icon: BookOpen },
    { name: 'Grammar', href: '/grammar', icon: GraduationCap },
    { name: 'Reading', href: '/reading', icon: Book },
    { name: 'Quizzes', href: '/test', icon: Puzzle },
    { name: 'Review', href: '/review', icon: CheckSquare },
    { name: 'Practice', href: '/calligraphy', icon: MoreHorizontal },
]

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const [isSettingsOpen, setIsSettingsOpen] = useState(false)

    return (
        <div className="layout-container">
            {/* Sidebar - Desktop */}
            <aside className="sidebar">
                <div className="sidebar-header">
                    <div className="logo-icon">汉</div>
                    <span className="logo-text">Mandarin Go</span>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`nav-item ${isActive ? 'active' : ''}`}
                            >
                                <item.icon className="nav-icon" size={20} />
                                <span>{item.name}</span>
                            </Link>
                        )
                    })}
                </nav>

                <div className="sidebar-footer">
                    <button className="settings-btn" onClick={() => setIsSettingsOpen(true)}>
                        <MoreHorizontal size={20} />
                        <span>Settings</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <div className="content-wrapper">
                    {children}
                </div>
            </main>

            {/* Bottom Nav - Mobile */}
            <nav className="bottom-nav">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                        >
                            <item.icon className="nav-icon" size={24} />
                            <span className="bottom-nav-text">{item.name}</span>
                        </Link>
                    )
                })}
            </nav>

            <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </div>
    )
}
