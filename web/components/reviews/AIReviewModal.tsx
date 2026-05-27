'use client'
import { useState } from 'react'
import { Sparkles, Loader2, RefreshCw } from 'lucide-react'
import Modal from '@/components/ui/Modal'

interface AIReviewModalProps {
  isOpen: boolean
  onClose: () => void
  bookTitle: string
  bookAuthor: string
  onApply: (draft: string) => void
}

const QUESTIONS = [
  '이 책에서 가장 인상 깊었던 장면이나 문장은 무엇인가요?',
  '이 책을 읽으면서 어떤 감정을 느꼈나요?',
  '이 책을 어떤 사람에게 추천하고 싶나요? (선택사항)',
]

export default function AIReviewModal({ isOpen, onClose, bookTitle, bookAuthor, onApply }: AIReviewModalProps) {
  const [answers, setAnswers] = useState(['', '', ''])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<'qa' | 'result'>('qa')

  const handleGenerate = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/ai/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookTitle, bookAuthor, questions: QUESTIONS, answers }),
      })
      const data = await res.json()
      setDraft(data.draft)
      setStep('result')
    } finally {
      setLoading(false)
    }
  }

  const handleApply = () => {
    onApply(draft)
    handleClose()
  }

  const handleClose = () => {
    setAnswers(['', '', ''])
    setDraft('')
    setStep('qa')
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="AI 리뷰 작성 도움"
      subtitle={`${bookTitle} · ${bookAuthor}`}
      size="md"
      headerClassName="bg-violet-50 border-violet-100"
    >
      {step === 'qa' ? (
        <div className="p-6 space-y-5">
          {QUESTIONS.map((q, i) => (
            <div key={i}>
              <label className="block text-sm font-semibold text-violet-700 mb-1.5">
                <span className="text-violet-400 mr-1.5">Q{i + 1}</span>{q}
              </label>
              <textarea
                rows={2}
                value={answers[i]}
                onChange={(e) => {
                  const next = [...answers]
                  next[i] = e.target.value
                  setAnswers(next)
                }}
                placeholder={i === 2 ? '건너뛰어도 됩니다' : '답변을 입력해 주세요'}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder:text-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent"
              />
            </div>
          ))}

          {/* Progress */}
          <div className="flex items-center justify-center gap-2 pt-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${answers[i] ? 'w-6 bg-violet-500' : 'w-4 bg-gray-200'}`} />
            ))}
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !answers[0] && !answers[1]}
            className="w-full py-3 bg-violet-600 text-white rounded-xl font-semibold text-sm hover:bg-violet-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? <><Loader2 size={16} className="animate-spin" /> 초안 생성 중...</> : <><Sparkles size={16} /> 리뷰 초안 생성하기</>}
          </button>
          <p className="text-xs text-gray-400 text-center -mt-2">답변을 건너뛰고 바로 생성해도 됩니다</p>
        </div>
      ) : (
        <div className="p-6 space-y-4">
          <div className="relative bg-gray-50 rounded-xl p-4 border-l-4 border-violet-400">
            <textarea
              rows={6}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="w-full bg-transparent text-sm text-gray-800 leading-relaxed resize-none focus:outline-none"
            />
          </div>
          <p className="text-xs text-gray-400">AI가 생성한 초안입니다. 자유롭게 수정하세요.</p>
          <div className="flex gap-3">
            <button
              onClick={() => setStep('qa')}
              className="flex-1 py-3 bg-white border border-violet-200 text-violet-700 rounded-xl font-medium text-sm hover:bg-violet-50 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw size={14} /> 다시 작성
            </button>
            <button
              onClick={handleApply}
              className="flex-2 py-3 px-6 bg-violet-600 text-white rounded-xl font-semibold text-sm hover:bg-violet-700 transition-colors"
            >
              리뷰에 적용하기 →
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
