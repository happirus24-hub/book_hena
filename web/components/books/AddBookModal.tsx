'use client'
import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import BookCover from '@/components/books/BookCover'
import { Book, ReadingStatus, PurchaseStore } from '@/lib/types'
import { cn } from '@/lib/cn'

interface AddBookModalProps {
  isOpen: boolean
  onClose: () => void
  book: Book | null
  onAdd: (book: Book, status: ReadingStatus, store: PurchaseStore) => void
}

const STATUS_OPTIONS: { value: ReadingStatus; label: string }[] = [
  { value: 'want', label: '읽고 싶음' },
  { value: 'reading', label: '읽는 중' },
  { value: 'done', label: '읽음' },
  { value: 'stopped', label: '중단' },
]

const STORE_OPTIONS: { value: NonNullable<PurchaseStore>; label: string }[] = [
  { value: 'yes24', label: 'Yes24' },
  { value: 'kyobo', label: '교보문고' },
  { value: 'aladin', label: '알라딘' },
  { value: 'other', label: '기타' },
]

export default function AddBookModal({ isOpen, onClose, book, onAdd }: AddBookModalProps) {
  const [status, setStatus] = useState<ReadingStatus>('want')
  const [store, setStore] = useState<PurchaseStore>(null)

  if (!book) return null

  const handleAdd = () => {
    onAdd(book, status, store)
    setStatus('want')
    setStore(null)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="서재에 추가" size="sm">
      <div className="p-6 space-y-5">
        {/* Book summary */}
        <div className="flex items-start gap-3">
          <BookCover title={book.title} author={book.author} cover={book.cover} className="w-14 h-20 shrink-0" />
          <div>
            <p className="font-semibold text-gray-900">{book.title}</p>
            <p className="text-sm text-gray-500 mt-0.5">{book.author} · {book.publisher}</p>
            {book.isbn13 && <p className="text-xs text-gray-400 mt-1">ISBN {book.isbn13}</p>}
          </div>
        </div>

        {/* Status */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">독서 상태 <span className="text-red-500">*</span></p>
          <div className="grid grid-cols-2 gap-2">
            {STATUS_OPTIONS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setStatus(value)}
                className={cn(
                  'py-2 px-3 rounded-xl text-sm font-medium border transition-all',
                  status === value
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Purchase store */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">
            구매처 <span className="text-xs font-normal text-gray-400">(선택사항)</span>
          </p>
          <div className="grid grid-cols-2 gap-2">
            {STORE_OPTIONS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setStore(store === value ? null : value)}
                className={cn(
                  'py-2 px-3 rounded-xl text-sm font-medium border transition-all',
                  store === value
                    ? 'bg-orange-50 text-orange-700 border-orange-300'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleAdd}
          className="w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-gray-700 transition-colors"
        >
          서재에 추가하기
        </button>
      </div>
    </Modal>
  )
}
