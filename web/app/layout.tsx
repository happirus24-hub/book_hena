import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '헤나서가 — 나만의 독서 관리',
  description: '국내 서점 연동으로 내 책장을 그대로 옮기고, 독서모임도 함께 관리하는 독서 관리 서비스',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
