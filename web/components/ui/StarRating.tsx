'use client'
import { useState } from 'react'
import { cn } from '@/lib/cn'

interface StarRatingProps {
  value: number | null
  onChange?: (rating: number) => void
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function StarRating({ value, onChange, readonly = false, size = 'md' }: StarRatingProps) {
  const [hovered, setHovered] = useState<number | null>(null)

  const sizeClass = { sm: 'text-base', md: 'text-2xl', lg: 'text-3xl' }[size]

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const active = hovered !== null ? star <= hovered : star <= (value ?? 0)
        return (
          <button
            key={star}
            type="button"
            disabled={readonly}
            onClick={() => onChange?.(star)}
            onMouseEnter={() => !readonly && setHovered(star)}
            onMouseLeave={() => !readonly && setHovered(null)}
            className={cn(
              sizeClass,
              'leading-none transition-colors',
              readonly ? 'cursor-default' : 'cursor-pointer',
              active ? 'text-amber-400' : 'text-gray-200',
            )}
          >
            ★
          </button>
        )
      })}
    </div>
  )
}
