import { NextRequest, NextResponse } from 'next/server'
import { SEARCH_RESULTS } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q') ?? ''

  if (!q.trim()) return NextResponse.json({ books: [] })

  // When ALADIN_TTB_KEY is set, call the real Aladin API instead
  const ttbKey = process.env.ALADIN_TTB_KEY
  if (ttbKey) {
    try {
      const url = `https://www.aladin.co.kr/ttb/api/ItemSearch.aspx?TTBKey=${ttbKey}&Query=${encodeURIComponent(q)}&QueryType=Keyword&SearchTarget=Book&Output=JS&Version=20131101&MaxResults=10`
      const res = await fetch(url)
      const data = await res.json()
      const books = (data.item ?? []).map((item: Record<string, string>) => ({
        id: item.isbn13 || item.itemId,
        title: item.title,
        author: item.author,
        publisher: item.publisher,
        pubDate: item.pubDate,
        isbn13: item.isbn13,
        cover: item.cover,
        categoryName: item.categoryName,
        description: item.description,
      }))
      return NextResponse.json({ books })
    } catch {
      // fall through to mock
    }
  }

  // Mock: filter by title or author
  const lower = q.toLowerCase()
  const filtered = SEARCH_RESULTS.filter(
    (b) =>
      b.title.toLowerCase().includes(lower) ||
      b.author.toLowerCase().includes(lower) ||
      b.isbn13?.includes(q),
  )
  return NextResponse.json({ books: filtered })
}
