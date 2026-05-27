'use client'
import { useState, useCallback } from 'react'
import { Search, Loader2 } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import BookCover from '@/components/books/BookCover'
import { Book } from '@/lib/types'

interface BookSearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (book: Book) => void
}

export default function BookSearchModal({ isOpen, onClose, onSelect }: BookSearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const search = useCallback(async (q: string) => {
    if (!q.trim()) { setResults([]); setSearched(false); return }
    setLoading(true)
    try {
      const res = await fetch(`/api/books/search?q=${encodeURIComponent(q)}`)
      const data = await res.json()
      setResults(data.books ?? [])
      setSearched(true)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setQuery(val)
    const timer = setTimeout(() => search(val), 300)
    return () => clearTimeout(timer)
  }

  const handleSelect = (book: Book) => {
    onSelect(book)
    setQuery('')
    setResults([])
    setSearched(false)
  }

  const handleClose = () => {
    setQuery('')
    setResults([])
    setSearched(false)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="책 추가" size="md">
      <div className="p-6 space-y-4">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            autoFocus
            type="text"
            placeholder="책 제목, 저자, ISBN으로 검색..."
            value={query}
            onChange={handleChange}
            className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          />
          {loading && <Loader2 size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 animate-spin" />}
        </div>

        {results.length > 0 && (
          <div className="space-y-1 max-h-80 overflow-y-auto -mx-1">
            <p className="text-xs text-gray-400 px-1 pb-1">검색 결과 {results.length}건</p>
            {results.map((book) => (
              <button
                key={book.id}
                onClick={() => handleSelect(book)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 text-left transition-colors group"
              >
                <BookCover title={book.title} author={book.author} cover={book.cover} className="w-10 h-14 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">{book.title}</p>
                  <p className="text-xs text-gray-500">{book.author} · {book.publisher}</p>
                  <p className="text-xs text-gray-400">{book.pubDate?.slice(0, 7)}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {searched && results.length === 0 && !loading && (
          <p className="text-sm text-gray-400 text-center py-4">검색 결과가 없습니다.</p>
        )}

        {!searched && !loading && (
          <p className="text-xs text-gray-400 text-center py-2">
            검색이 안 되나요?{' '}
            <button className="text-indigo-600 underline">직접 입력하기</button>
          </p>
        )}
      </div>
    </Modal>
  )
}
