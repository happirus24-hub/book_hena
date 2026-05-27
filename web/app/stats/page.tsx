import Navbar from '@/components/layout/Navbar'
import { MOCK_USER_BOOKS } from '@/lib/mock-data'

function getMonthlyStats() {
  const monthly: Record<string, number> = {}
  for (const ub of MOCK_USER_BOOKS) {
    if (ub.status === 'done' && ub.completedAt) {
      const month = ub.completedAt.slice(0, 7)
      monthly[month] = (monthly[month] ?? 0) + 1
    }
  }
  return Object.entries(monthly).sort(([a], [b]) => a.localeCompare(b))
}

export default function StatsPage() {
  const done = MOCK_USER_BOOKS.filter((ub) => ub.status === 'done')
  const reading = MOCK_USER_BOOKS.filter((ub) => ub.status === 'reading')
  const want = MOCK_USER_BOOKS.filter((ub) => ub.status === 'want')
  const stopped = MOCK_USER_BOOKS.filter((ub) => ub.status === 'stopped')
  const monthly = getMonthlyStats()
  const maxCount = Math.max(...monthly.map(([, v]) => v), 1)

  const avgRating =
    done.filter((ub) => ub.review?.rating != null).reduce((s, ub) => s + (ub.review!.rating ?? 0), 0) /
    (done.filter((ub) => ub.review?.rating != null).length || 1)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        <h1 className="text-2xl font-bold text-gray-900">독서 통계</h1>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: '읽은 책', value: done.length, unit: '권', color: 'bg-indigo-50 text-indigo-700' },
            { label: '읽는 중', value: reading.length, unit: '권', color: 'bg-emerald-50 text-emerald-700' },
            { label: '읽고 싶음', value: want.length, unit: '권', color: 'bg-amber-50 text-amber-700' },
            { label: '평균 별점', value: avgRating.toFixed(1), unit: '★', color: 'bg-orange-50 text-orange-700' },
          ].map(({ label, value, unit, color }) => (
            <div key={label} className={`rounded-2xl p-5 border border-transparent ${color}`}>
              <p className="text-3xl font-bold">{value}<span className="text-base font-normal ml-1">{unit}</span></p>
              <p className="text-sm mt-1 opacity-70">{label}</p>
            </div>
          ))}
        </div>

        {/* Monthly bar chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-6">월별 완독</h2>
          {monthly.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">아직 완독한 책이 없어요</p>
          ) : (
            <div className="flex items-end gap-3 h-36">
              {monthly.map(([month, count]) => (
                <div key={month} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className="text-xs font-semibold text-gray-600">{count}</span>
                  <div
                    className="w-full bg-gray-900 rounded-t-md transition-all duration-500"
                    style={{ height: `${(count / maxCount) * 100}px` }}
                  />
                  <span className="text-xs text-gray-400 whitespace-nowrap">{month.slice(5)}월</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Status breakdown */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-4">상태별 현황</h2>
          <div className="space-y-3">
            {[
              { label: '읽음', count: done.length, color: 'bg-indigo-500' },
              { label: '읽고 싶음', count: want.length, color: 'bg-amber-400' },
              { label: '읽는 중', count: reading.length, color: 'bg-emerald-500' },
              { label: '중단', count: stopped.length, color: 'bg-purple-400' },
            ].map(({ label, count, color }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-20">{label}</span>
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${color} rounded-full transition-all duration-700`}
                    style={{ width: `${(count / MOCK_USER_BOOKS.length) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-700 w-8 text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
