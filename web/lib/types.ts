export type ReadingStatus = 'want' | 'reading' | 'done' | 'stopped'
export type PurchaseStore = 'yes24' | 'kyobo' | 'aladin' | 'other' | null
export type ReviewVisibility = 'private' | 'club' | 'public'

export interface Book {
  id: string
  title: string
  author: string
  publisher: string
  pubDate: string
  isbn13: string
  cover: string
  categoryName: string
  description: string
}

export interface Review {
  id: string
  userBookId: string
  rating: number | null
  oneLiner: string | null
  content: string | null
  visibility: ReviewVisibility
  createdAt: string
  updatedAt: string
}

export interface UserBook {
  id: string
  userId: string
  book: Book
  status: ReadingStatus
  purchaseStore: PurchaseStore
  completedAt: string | null
  createdAt: string
  review?: Review
}

export interface ClubMember {
  id: string
  userId: string
  name: string
  avatarColor: string
  joinedAt: string
  bookStatus: ReadingStatus | null
  rating: number | null
}

export interface Club {
  id: string
  name: string
  description: string
  ownerId: string
  currentBook: Book | null
  meetingDate: string | null
  meetingLocation: string | null
  members: ClubMember[]
  createdAt: string
}

export interface User {
  id: string
  name: string
  email: string
  avatarColor: string
}
