'use client'
import { useState } from 'react'
import { Plus, Copy, Settings, ChevronDown, MapPin, Calendar } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import BookCover from '@/components/books/BookCover'
import StarRating from '@/components/ui/StarRating'
import { StatusBadge } from '@/components/ui/StatusBadge'
import Modal from '@/components/ui/Modal'
import { MOCK_CLUBS } from '@/lib/mock-data'
import { Club, ClubMember } from '@/lib/types'
import { cn } from '@/lib/cn'

export default function ClubPage() {
  const [clubs, setClubs] = useState<Club[]>(MOCK_CLUBS)
  const [selectedClubId, setSelectedClubId] = useState(MOCK_CLUBS[0]?.id)
  const [createOpen, setCreateOpen] = useState(false)
  const [newName, setNewName] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [copied, setCopied] = useState(false)

  const selectedClub = clubs.find((c) => c.id === selectedClubId)

  const doneCount = selectedClub?.members.filter((m) => m.bookStatus === 'done').length ?? 0
  const totalCount = selectedClub?.members.length ?? 0
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0

  const handleCreate = () => {
    if (!newName.trim()) return
    const club: Club = {
      id: `club-${Date.now()}`,
      name: newName.trim(),
      description: newDesc.trim(),
      ownerId: 'user-1',
      currentBook: null,
      meetingDate: null,
      meetingLocation: null,
      members: [{ id: `m-new`, userId: 'user-1', name: '김현아', avatarColor: '#4F46E5', joinedAt: new Date().toISOString().slice(0, 10), bookStatus: null, rating: null }],
      createdAt: new Date().toISOString().slice(0, 10),
    }
    setClubs((prev) => [...prev, club])
    setSelectedClubId(club.id)
    setNewName('')
    setNewDesc('')
    setCreateOpen(false)
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://henasoega.app/invite/${selectedClubId}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">독서모임</h1>
          <button
            onClick={() => setCreateOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-700 transition-colors"
          >
            <Plus size={16} /> 새 모임 만들기
          </button>
        </div>

        {/* Club selector */}
        <div className="flex items-center gap-3 flex-wrap">
          {clubs.map((club) => (
            <button
              key={club.id}
              onClick={() => setSelectedClubId(club.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all',
                selectedClubId === club.id
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
              )}
            >
              <span>{club.name}</span>
              <span className={cn('text-xs', selectedClubId === club.id ? 'text-white/60' : 'text-gray-400')}>
                {club.members.length}명
              </span>
            </button>
          ))}
        </div>

        {selectedClub ? (
          <div className="space-y-6">
            {/* Club header */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{selectedClub.name}</h2>
                {selectedClub.description && (
                  <p className="text-sm text-gray-500 mt-1">{selectedClub.description}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:border-gray-400 transition-colors">
                  <Settings size={14} /> 모임 설정
                </button>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm text-indigo-600 hover:border-indigo-300 transition-colors"
                >
                  <Copy size={14} /> {copied ? '복사됨 ✓' : '초대 링크 복사'}
                </button>
              </div>
            </div>

            {/* This month's book */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">이달의 책</h3>
                <button className="text-xs text-indigo-600 hover:underline">책 변경</button>
              </div>

              {selectedClub.currentBook ? (
                <div className="flex items-start gap-4">
                  <BookCover
                    title={selectedClub.currentBook.title}
                    author={selectedClub.currentBook.author}
                    cover={selectedClub.currentBook.cover}
                    className="w-16 h-22 shrink-0 rounded-lg"
                  />
                  <div className="flex-1 space-y-1.5">
                    <p className="font-bold text-gray-900 text-lg">{selectedClub.currentBook.title}</p>
                    <p className="text-sm text-gray-500">{selectedClub.currentBook.author} · {selectedClub.currentBook.publisher}</p>
                    {selectedClub.meetingDate && (
                      <div className="flex items-center gap-1.5 text-sm text-gray-500">
                        <Calendar size={13} />
                        <span>모임일: {selectedClub.meetingDate}</span>
                      </div>
                    )}
                    {selectedClub.meetingLocation && (
                      <div className="flex items-center gap-1.5 text-sm text-gray-500">
                        <MapPin size={13} />
                        <span>{selectedClub.meetingLocation}</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center py-6 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-xl">
                  이달의 책이 아직 선정되지 않았습니다.
                </div>
              )}
            </div>

            {/* Member progress */}
            {selectedClub.currentBook && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">멤버 독서 현황</h3>
                  <span className="text-sm text-gray-500">{totalCount}명 중 {doneCount}명 읽음</span>
                </div>

                {/* Progress bar */}
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gray-900 rounded-full transition-all duration-700"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400">{progressPct}% 완료</p>

                {/* Member table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-xs text-gray-400 border-b border-gray-100">
                        <th className="text-left pb-2 font-medium w-8" />
                        <th className="text-left pb-2 font-medium">멤버</th>
                        <th className="text-left pb-2 font-medium">독서 상태</th>
                        <th className="text-left pb-2 font-medium">별점</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {selectedClub.members.map((member: ClubMember) => (
                        <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                          <td className="py-3">
                            <div
                              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                              style={{ backgroundColor: member.avatarColor }}
                            >
                              {member.name[0]}
                            </div>
                          </td>
                          <td className="py-3 font-medium text-gray-900">
                            {member.name}
                            {member.userId === 'user-1' && (
                              <span className="ml-1.5 text-xs text-gray-400">(나)</span>
                            )}
                          </td>
                          <td className="py-3">
                            {member.bookStatus ? (
                              <StatusBadge status={member.bookStatus} />
                            ) : (
                              <span className="text-gray-300 text-xs">—</span>
                            )}
                          </td>
                          <td className="py-3">
                            {member.rating != null ? (
                              <StarRating value={member.rating} readonly size="sm" />
                            ) : (
                              <span className="text-gray-300 text-xs">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-medium mb-1">참여 중인 모임이 없어요</p>
            <p className="text-sm">새 모임을 만들거나 초대 링크로 참여해 보세요</p>
          </div>
        )}
      </main>

      {/* Create Club Modal */}
      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="새 독서모임 만들기" size="sm">
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              모임 이름 <span className="text-red-500">*</span>
            </label>
            <input
              autoFocus
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="예: 북클럽 강남, 월요 독서모임..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              모임 소개 <span className="text-xs font-normal text-gray-400">(선택사항)</span>
            </label>
            <textarea
              rows={3}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="모임을 소개하는 글을 적어주세요"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder:text-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>
          <button
            onClick={handleCreate}
            disabled={!newName.trim()}
            className="w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            모임 만들고 초대 링크 받기
          </button>
          <p className="text-xs text-gray-400 text-center">만든 뒤 초대 링크를 공유해 멤버를 초대할 수 있습니다</p>
        </div>
      </Modal>
    </div>
  )
}
