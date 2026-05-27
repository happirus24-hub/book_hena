'use client'
import { useState, use } from 'react'
import Link from 'next/link'
import { ChevronLeft, Sparkles } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import BookCover from '@/components/books/BookCover'
import StarRating from '@/components/ui/StarRating'
import { StatusBadge, StoreBadge, STATUS_LABELS } from '@/components/ui/StatusBadge'
import AIReviewModal from '@/components/reviews/AIReviewModal'
import { MOCK_USER_BOOKS } from '@/lib/mock-data'
import { ReadingStatus, ReviewVisibility } from '@/lib/types'
import { cn } from '@/lib/cn'

const STATUS_OPTIONS: ReadingStatus[] = ['want', 'reading', 'done', 'stopped']
const VISIBILITY_OPTIONS: { value: ReviewVisibility; label: string }[] = [
  { value: 'private', label: '나만 보기' },
  { value: 'club', label: '모임에 공개' },
  { value: 'public', label: '전체 공개' },
]

export default function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const initial = MOCK_USER_BOOKS.find((ub) => ub.id === id)

  const [userBook, setUserBook] = useState(initial)
  const [rating, setRating] = useState<number | null>(initial?.review?.rating ?? null)
  const [oneLiner, setOneLiner] = useState(initial?.review?.oneLiner ?? '')
  const [content, setContent] = useState(initial?.review?.content ?? '')
  const [visibility, setVisibility] = useState<ReviewVisibility>(initial?.review?.visibility ?? 'private')
  const [saved, setSaved] = useState(false)
  const [aiOpen, setAiOpen] = useState(false)

  if (!userBook) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-16 text-center text-gray-400">
          <p>책을 찾을 수 없어요.</p>
          <Link href="/library" className="text-indigo-600 underline mt-2 inline-block">서재로 돌아가기</Link>
        </div>
      </div>
    )
  }

  const { book } = userBook

  const handleStatusChange = (status: ReadingStatus) => {
    setUserBook((prev) => prev ? { ...prev, status } : prev)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <Link href="/library" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-6">
          <ChevronLeft size={16} /> 서재로 돌아가기
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* Left: book info */}
          <div className="space-y-4">
            <BookCover title={book.title} author={book.author} cover={book.cover} className="w-full aspect-[2/3] rounded-xl" />

            {/* Status selector */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100 space-y-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">독서 상태</p>
              <div className="grid grid-cols-2 gap-1.5">
                {STATUS_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(s)}
                    className={cn(
                      'py-1.5 rounded-lg text-xs font-medium transition-all border',
                      userBook.status === s
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                    )}
                  >
                    {STATUS_LABELS[s]}
                  </button>
                ))}
              </div>
            </div>

            {/* Purchase store */}
            {userBook.purchaseStore && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">구매처</span>
                <StoreBadge store={userBook.purchaseStore} />
              </div>
            )}
          </div>

          {/* Right: details + review */}
          <div className="space-y-6">
            {/* Book header */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
              <p className="text-gray-500 mt-1">{book.author} · {book.publisher} · {book.pubDate?.slice(0, 7)}</p>
              <div className="flex items-center gap-2 mt-2">
                <StatusBadge status={userBook.status} />
                {userBook.completedAt && (
                  <span className="text-xs text-gray-400">완독 {userBook.completedAt}</span>
                )}
              </div>
              {book.description && (
                <p className="text-sm text-gray-500 mt-4 leading-relaxed line-clamp-3">{book.description}</p>
              )}
            </div>

            {/* Review section */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 space-y-5">
              <h2 className="text-lg font-bold text-gray-900">내 리뷰</h2>

              {/* Star rating */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-500 w-14">별점</span>
                <StarRating value={rating} onChange={setRating} size="lg" />
                {rating != null && (
                  <button onClick={() => setRating(null)} className="text-xs text-gray-400 hover:text-gray-600">지우기</button>
                )}
              </div>

              {/* One-liner */}
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1.5">한줄평</label>
                <input
                  type="text"
                  value={oneLiner}
                  onChange={(e) => setOneLiner(e.target.value)}
                  placeholder="이 책을 한 줄로 표현한다면?"
                  maxLength={100}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              {/* Full review */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-gray-500">리뷰</label>
                  <button
                    onClick={() => setAiOpen(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-50 text-violet-700 rounded-lg text-xs font-medium hover:bg-violet-100 transition-colors border border-violet-200"
                  >
                    <Sparkles size={12} /> AI 리뷰 도움받기
                  </button>
                </div>
                <textarea
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="자유롭게 리뷰를 작성해 보세요..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder:text-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              {/* Visibility */}
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-sm font-medium text-gray-500">공개 범위</span>
                {VISIBILITY_OPTIONS.map(({ value, label }) => (
                  <label key={value} className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="visibility"
                      value={value}
                      checked={visibility === value}
                      onChange={() => setVisibility(value)}
                      className="accent-gray-900"
                    />
                    <span className="text-sm text-gray-600">{label}</span>
                  </label>
                ))}
              </div>

              {/* Save button */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  onClick={handleSave}
                  className={cn(
                    'px-6 py-2.5 rounded-xl font-semibold text-sm transition-all',
                    saved
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-900 text-white hover:bg-gray-700'
                  )}
                >
                  {saved ? '저장됨 ✓' : '저장하기'}
                </button>
                <Link href="/library" className="text-sm text-gray-400 hover:text-gray-600">취소</Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <AIReviewModal
        isOpen={aiOpen}
        onClose={() => setAiOpen(false)}
        bookTitle={book.title}
        bookAuthor={book.author}
        onApply={(draft) => { setContent(draft); setAiOpen(false) }}
      />
    </div>
  )
}
