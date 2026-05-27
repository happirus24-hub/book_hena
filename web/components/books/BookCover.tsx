import { cn } from '@/lib/cn'

interface BookCoverProps {
  title: string
  author: string
  cover?: string
  className?: string
}

const COVER_COLORS = [
  'from-indigo-400 to-purple-500',
  'from-emerald-400 to-teal-500',
  'from-amber-400 to-orange-500',
  'from-rose-400 to-pink-500',
  'from-sky-400 to-blue-500',
  'from-violet-400 to-purple-600',
]

function getCoverColor(title: string) {
  let hash = 0
  for (const char of title) hash = char.charCodeAt(0) + ((hash << 5) - hash)
  return COVER_COLORS[Math.abs(hash) % COVER_COLORS.length]
}

export default function BookCover({ title, author, cover, className }: BookCoverProps) {
  if (cover) {
    return (
      <img src={cover} alt={title} className={cn('object-cover rounded-md', className)} />
    )
  }

  const gradient = getCoverColor(title)
  const shortTitle = title.length > 8 ? title.slice(0, 8) + '…' : title
  const shortAuthor = author.split(' ')[0]

  return (
    <div className={cn('rounded-md bg-gradient-to-br flex flex-col items-center justify-center text-white relative overflow-hidden', gradient, className)}>
      <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(255,255,255,0.1)_4px,rgba(255,255,255,0.1)_8px)]" />
      <span className="text-center font-bold leading-tight px-2 drop-shadow text-sm">{shortTitle}</span>
      <span className="text-xs opacity-80 mt-1">{shortAuthor}</span>
    </div>
  )
}
