import Link from 'next/link'
import { BookOpen } from 'lucide-react'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 space-y-6">
        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gray-900 rounded-2xl mb-2">
            <BookOpen size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">헤나서가</h1>
          <p className="text-sm text-gray-500 leading-relaxed">
            국내 서점 연동으로 내 책장을 그대로 옮기고,<br />독서모임도 함께 관리하세요
          </p>
        </div>

        {/* Social Login */}
        <div className="space-y-3">
          <Link
            href="/library"
            className="flex items-center justify-center gap-3 w-full py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            구글로 시작하기
          </Link>

          <Link
            href="/library"
            className="flex items-center justify-center gap-3 w-full py-3 bg-yellow-400 rounded-xl text-sm font-medium text-yellow-900 hover:bg-yellow-300 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3C7.03 3 3 6.14 3 10c0 2.54 1.57 4.77 3.94 6.07-.17.6-.64 2.17-.73 2.5-.12.4.15.4.31.29.13-.09 1.69-1.16 2.37-1.63.67.09 1.36.14 2.11.14 4.97 0 9-3.14 9-7S16.97 3 12 3z"/>
            </svg>
            카카오로 시작하기
          </Link>
        </div>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-xs text-gray-400">또는 이메일로</span>
          </div>
        </div>

        {/* Email Login */}
        <div className="space-y-3">
          <input
            type="email"
            placeholder="이메일 주소"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
          <input
            type="password"
            placeholder="비밀번호"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
          <Link
            href="/library"
            className="block w-full py-3 bg-gray-900 text-white text-center rounded-xl text-sm font-semibold hover:bg-gray-700 transition-colors"
          >
            로그인
          </Link>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
          <button className="hover:text-gray-600">회원가입</button>
          <span>·</span>
          <button className="hover:text-gray-600">비밀번호 찾기</button>
        </div>
      </div>
    </div>
  )
}
