'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen } from 'lucide-react'
import { cn } from '@/lib/cn'
import { MOCK_USER } from '@/lib/mock-data'

const NAV_ITEMS = [
  { href: '/library', label: '서재' },
  { href: '/club', label: '독서모임' },
  { href: '/stats', label: '통계' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 bg-gray-900 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-8">
        <Link href="/library" className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 bg-white rounded-md flex items-center justify-center">
            <BookOpen size={15} className="text-gray-900" />
          </div>
          <span className="text-white font-bold text-base">헤나서가</span>
        </Link>

        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map(({ href, label }) => {
            const active = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                  active ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5',
                )}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold"
            style={{ backgroundColor: MOCK_USER.avatarColor }}
          >
            {MOCK_USER.name[0]}
          </div>
          <span className="text-sm text-gray-300 hidden sm:block">{MOCK_USER.name}</span>
        </div>
      </div>
    </header>
  )
}
