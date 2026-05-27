import { cn } from '@/lib/cn'
import { ReadingStatus, PurchaseStore } from '@/lib/types'

const STATUS_LABELS: Record<ReadingStatus, string> = {
  want: '읽고 싶음',
  reading: '읽는 중',
  done: '읽음',
  stopped: '중단',
}

const STATUS_STYLES: Record<ReadingStatus, string> = {
  want: 'bg-amber-50 text-amber-700 border-amber-200',
  reading: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  done: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  stopped: 'bg-purple-50 text-purple-700 border-purple-200',
}

const STORE_LABELS: Record<NonNullable<PurchaseStore>, string> = {
  yes24: 'Yes24',
  kyobo: '교보문고',
  aladin: '알라딘',
  other: '기타',
}

const STORE_STYLES: Record<NonNullable<PurchaseStore>, string> = {
  yes24: 'bg-blue-50 text-blue-700 border-blue-200',
  kyobo: 'bg-teal-50 text-teal-700 border-teal-200',
  aladin: 'bg-orange-50 text-orange-700 border-orange-200',
  other: 'bg-gray-50 text-gray-600 border-gray-200',
}

interface StatusBadgeProps {
  status: ReadingStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border', STATUS_STYLES[status], className)}>
      {STATUS_LABELS[status]}
    </span>
  )
}

interface StoreBadgeProps {
  store: NonNullable<PurchaseStore>
  className?: string
}

export function StoreBadge({ store, className }: StoreBadgeProps) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border', STORE_STYLES[store], className)}>
      {STORE_LABELS[store]}
    </span>
  )
}

export { STATUS_LABELS, STORE_LABELS }
