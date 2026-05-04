export interface ForumCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  threadCount: number;
  postCount: number;
}
export interface ForumThread {
  id: string;
  categoryId: string;
  authorId: string;
  authorName: string;
  title: string;
  content: string;
  isPinned: boolean;
  isLocked: boolean;
  viewCount: number;
  replyCount: number;
  createdAt: string;
  lastActivityAt: string;
}
export interface ForumPost {
  id: string;
  threadId: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
  editedAt?: string;
  likes: number;
}
export const mockForumCategories: ForumCategory[] = [{
  id: 'cat1',
  name: 'Booking & Touring',
  description: 'Discuss booking strategies, tour planning, and venue relationships',
  icon: 'map',
  threadCount: 234,
  postCount: 1876
}, {
  id: 'cat2',
  name: 'Rock & Indie',
  description: 'Genre-specific discussion for rock and indie artists',
  icon: 'guitar',
  threadCount: 189,
  postCount: 1432
}, {
  id: 'cat3',
  name: 'Electronic & DJ',
  description: 'Electronic music production, live performance, and DJ techniques',
  icon: 'disc',
  threadCount: 156,
  postCount: 1124
}, {
  id: 'cat4',
  name: 'Folk & Acoustic',
  description: 'Acoustic performances, songwriting, and intimate venues',
  icon: 'music',
  threadCount: 98,
  postCount: 756
}, {
  id: 'cat5',
  name: 'Business & Contracts',
  description: 'Contracts, negotiations, taxes, and music business',
  icon: 'briefcase',
  threadCount: 145,
  postCount: 987
}];
export const mockForumThreads: ForumThread[] = [{
  id: 'thread1',
  categoryId: 'cat1',
  authorId: 'u1',
  authorName: 'Arctic Monkeys Cover Band',
  title: 'How to approach venues for the first time?',
  content: "I'm trying to book my first shows outside my hometown. What's the best way to reach out to venues? Email templates? Phone calls? Any tips appreciated!",
  isPinned: false,
  isLocked: false,
  viewCount: 342,
  replyCount: 18,
  createdAt: '2023-11-10T14:00:00Z',
  lastActivityAt: '2023-11-15T09:30:00Z'
}, {
  id: 'thread2',
  categoryId: 'cat2',
  authorId: 'u5',
  authorName: 'Sarah Chen',
  title: '[GUIDE] Building a sustainable regional tour',
  content: "After 8 years of touring, here's what I've learned about building profitable regional tours. Let me break down route planning, budgeting, and venue selection...",
  isPinned: true,
  isLocked: false,
  viewCount: 1243,
  replyCount: 67,
  createdAt: '2023-11-01T10:00:00Z',
  lastActivityAt: '2023-11-16T16:45:00Z'
}, {
  id: 'thread3',
  categoryId: 'cat5',
  authorId: 'u7',
  authorName: 'Alex Rivera',
  title: 'Red flags in venue contracts - what to watch for',
  content: 'Been doing this for 10 years and seen some sketchy contracts. Here are the red flags you should never ignore...',
  isPinned: true,
  isLocked: false,
  viewCount: 892,
  replyCount: 45,
  createdAt: '2023-10-28T11:00:00Z',
  lastActivityAt: '2023-11-14T13:20:00Z'
}];
export const mockForumPosts: ForumPost[] = [{
  id: 'post1',
  threadId: 'thread1',
  authorId: 'u5',
  authorName: 'Sarah Chen',
  content: "Great question! I always start with a personalized email. Research the venue first - check their calendar, see what bands they book. Mention a specific show you attended or band you saw there. Shows you're serious and not just mass emailing.",
  createdAt: '2023-11-10T15:30:00Z',
  likes: 12
}, {
  id: 'post2',
  threadId: 'thread1',
  authorId: 'u6',
  authorName: 'Marcus Johnson',
  content: 'Also include links to your best live video, not just studio recordings. Venues want to see you can perform. And keep it short - 3-4 sentences max.',
  createdAt: '2023-11-10T16:15:00Z',
  likes: 8
}];
export function getThreadsByCategory(categoryId: string): ForumThread[] {
  return mockForumThreads.filter(t => t.categoryId === categoryId);
}
export function getPostsByThread(threadId: string): ForumPost[] {
  return mockForumPosts.filter(p => p.threadId === threadId);
}