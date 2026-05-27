import { NextRequest, NextResponse } from 'next/server'

interface ReviewRequest {
  bookTitle: string
  bookAuthor: string
  questions: string[]
  answers: string[]
}

export async function POST(request: NextRequest) {
  const body: ReviewRequest = await request.json()
  const { bookTitle, bookAuthor, questions, answers } = body

  const apiKey = process.env.ANTHROPIC_API_KEY

  if (apiKey) {
    try {
      const qa = questions
        .map((q, i) => answers[i]?.trim() ? `Q: ${q}\nA: ${answers[i]}` : null)
        .filter(Boolean)
        .join('\n\n')

      const prompt = `다음은 독자가 "${bookTitle}" (${bookAuthor})을 읽고 답한 Q&A입니다.\n\n${qa}\n\n위 내용을 바탕으로 자연스럽고 진솔한 독서 리뷰를 200자 내외로 작성해 주세요. 독자의 목소리를 살려주세요.`

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 512,
          messages: [{ role: 'user', content: prompt }],
        }),
      })

      const data = await res.json()
      const draft = data.content?.[0]?.text ?? ''
      return NextResponse.json({ draft })
    } catch {
      // fall through to mock
    }
  }

  // Mock draft when no API key
  const qa = answers.filter(Boolean).join(' ')
  const mockDraft = `${bookTitle}을(를) 읽으면서 ${qa ? qa.slice(0, 40) + '…' : '많은 것을 느꼈다'}. ${bookAuthor}의 문장은 언제나 독자를 그 자리에 붙잡아 두는 힘이 있다. 쉽게 지나칠 수 없는 이야기들이 차곡차곡 쌓여 마음 한켠에 오래 남는다.`

  return NextResponse.json({ draft: mockDraft })
}
