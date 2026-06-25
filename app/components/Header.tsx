'use client'

import { useThemeStore } from '@/app/store/themeStore'
import Link from 'next/link'

export default function Header() {
  const { isDark, toggleTheme } = useThemeStore()

  return (
    <header className={`${isDark ? 'bg-slate-900 text-white' : 'bg-white text-black'} p-6 shadow-md`}>
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          Prashant
        </Link>
        
        <nav className="flex gap-6 items-center">
          <Link href="/skills" className="hover:opacity-70">Skills</Link>
          <Link href="/blog" className="hover:opacity-70">Blog</Link>
          <Link href="/projects" className="hover:opacity-70">Projects</Link>
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded bg-slate-200 dark:bg-slate-700"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  )
}