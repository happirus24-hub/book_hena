'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, LayoutGrid, List, Plus } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import BookCover from '@/components/books/BookCover'
import { StatusBadge, StoreBadge } from '@/components/ui/StatusBadge'
import StarRating from '@/components/ui/StarRating'
import BookSearchModal from '@/components/books/BookSearchModal'
import AddBookModal from '@/components/books/AddBookModal'
import { MOCK_USER_BOOKS } from '@/lib/mock-data'
import { UserBook, Book, ReadingStatus, PurchaseStore } from '@/lib/types'
import { cn } from '@/lib/cn'

type ViewMode = 'list' | 'grid'
type FilterTab = 'all' | ReadingStatus

const FILTER_TABS: { value: FilterTab; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'want', label: '읽고 싶음' },
  { value: 'reading', label: '읽는 중' },
  { value: 'done', label: '읽음' },
  { value: 'stopped', label: '중단' },
]

export default function LibraryPage() {
  const [userBooks, setUserBooks] = useState<UserBook[]>(MOCK_USER_BOOKS)
  const [view, setView] = useState<ViewMode>('list')
  const [filter, setFilter] = useState<FilterTab>('all')
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [addBook, setAddBook] = useState<Book | null>(null)

  const filtered = useMemo(() => {
    return userBooks.filter((ub) => {
      if (filter !== 'all' && ub.status !== filter) return false
      if (query) {
        const q = query.toLowerCase()
        return ub.book.title.toLowerCase().includes(q) || ub.book.author.toLowerCase().includes(q)
      }
      return true
    })
  }, [userBooks, filter, query])

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: userBooks.length }
    for (const ub of userBooks) c[ub.status] = (c[ub.status] ?? 0) + 1
    return c
  }, [userBooks])

  const handleAdd = (book: Book, status: ReadingStatus, store: PurchaseStore) => {
    const newUb: UserBook = {
      id: `ub-${Date.now()}`,
      userId: 'user-1',
      book,
      status,
      purchaseStore: store,
      completedAt: status === 'done' ? new Date().toISOString().slice(0, 10) : null,
      createdAt: new Date().toISOString().slice(0, 10),
    }
    setUserBooks((prev) => [newUb, ...prev])
    setAddBook(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">내 서재</h1>
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-700 transition-colors"
          >
            <Plus size={16} /> 책 추가
          </button>
        </div>

        {/* Filter tabs + controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-1.5 flex-wrap">
            {FILTER_TABS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setFilter(value)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                  filter === value
                    ? 'bg-gray-900 text-white'
                    : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-400',
                )}
              >
                {label}
                <span className={cn('ml-1.5 text-xs', filter === value ? 'text-white/70' : 'text-gray-400')}>
                  {counts[value] ?? 0}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="검색..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-8 pr-3 py-2 bg-white border border-gray-200 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 w-40"
              />
            </div>
            <div className="flex border border-gray-200 rounded-xl overflow-hidden bg-white">
              {(['list', 'grid'] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={cn('p-2 transition-colors', view === v ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-gray-600')}
                >
                  {v === 'list' ? <List size={16} /> : <LayoutGrid size={16} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-medium mb-1">책이 없어요</p>
            <p className="text-sm">상단의 &apos;책 추가&apos; 버튼으로 서재를 채워보세요</p>
          </div>
        )}

        {/* List view */}
        {view === 'list' && filtered.length > 0 && (
          <div className="space-y-2">
            {filtered.map((ub) => (
              <Link
                key={ub.id}
                href={`/library/${ub.id}`}
                className="flex items-center gap-4 bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-300 hover:shadow-sm transition-all group"
              >
                <BookCover title={ub.book.title} author={ub.book.author} cover={ub.book.cover} className="w-12 h-16 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">{ub.book.title}</p>
                  <p className="text-sm text-gray-500">{ub.book.author} · {ub.book.publisher}</p>
                  {ub.review?.oneLiner && (
                    <p className="text-xs text-gray-400 mt-1 truncate">"{ub.review.oneLiner}"</p>
                  )}
                  {ub.status === 'done' && ub.completedAt && (
                    <p className="text-xs text-gray-400 mt-1">완독 {ub.completedAt}</p>
                  )}
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <StatusBadge status={ub.status} />
                  {ub.review?.rating != null && (
                    <StarRating value={ub.review.rating} readonly size="sm" />
                  )}
                  {ub.purchaseStore && <StoreBadge store={ub.purchaseStore} />}
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Grid view */}
        {view === 'grid' && filtered.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filtered.map((ub) => (
              <Link
                key={ub.id}
                href={`/library/${ub.id}`}
                className="group flex flex-col gap-2"
              >
                <BookCover
                  title={ub.book.title}
                  author={ub.book.author}
                  cover={ub.book.cover}
                  className="w-full aspect-[2/3] group-hover:scale-105 transition-transform"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">{ub.book.title}</p>
                  <div className="flex items-center justify-between gap-1 mt-1">
                    <StatusBadge status={ub.status} />
                    {ub.review?.rating != null && <StarRating value={ub.review.rating} readonly size="sm" />}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <BookSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={(book) => { setSearchOpen(false); setAddBook(book) }}
      />
      <AddBookModal
        isOpen={!!addBook}
        onClose={() => setAddBook(null)}
        book={addBook}
        onAdd={handleAdd}
      />
    </div>
  )
}
