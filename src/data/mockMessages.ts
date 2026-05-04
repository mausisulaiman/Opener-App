export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  senderType: 'artist' | 'promoter';
  recipientId: string;
  content: string;
  timestamp: string;
  read: boolean;
}
export interface MessageThread {
  id: string;
  applicationId: string;
  openingId: string;
  artistId: string;
  artistName: string;
  promoterId: string;
  promoterName: string;
  venueName: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  artistAvatar?: string;
  promoterAvatar?: string;
}
export const mockThreads: MessageThread[] = [{
  id: 't1',
  applicationId: 'app3',
  openingId: '3',
  artistId: 'u4',
  artistName: 'Johnny Rotten',
  promoterId: 'u3',
  promoterName: 'IMP Concerts',
  venueName: '9:30 Club',
  lastMessage: 'Sounds good, see you at load-in!',
  lastMessageTime: '2023-10-19T15:30:00',
  unreadCount: 1,
  artistAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
}, {
  id: 't2',
  applicationId: 'app1',
  openingId: '1',
  artistId: 'u1',
  artistName: 'Alex Turner',
  promoterId: 'u3',
  promoterName: 'Red River Productions',
  venueName: 'The Velvet Lounge',
  lastMessage: 'Do you have a tech rider we can review?',
  lastMessageTime: '2023-10-18T10:15:00',
  unreadCount: 0,
  artistAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
}];
export const mockMessages: Message[] = [{
  id: 'm1',
  threadId: 't1',
  senderId: 'u3',
  senderName: 'IMP Concerts',
  senderType: 'promoter',
  recipientId: 'u4',
  content: 'Hey Johnny, we accepted your application! Can you confirm load-in time at 5pm?',
  timestamp: '2023-10-19T14:00:00',
  read: true
}, {
  id: 'm2',
  threadId: 't1',
  senderId: 'u4',
  senderName: 'Johnny Rotten',
  senderType: 'artist',
  recipientId: 'u3',
  content: 'Sounds good, see you at load-in!',
  timestamp: '2023-10-19T15:30:00',
  read: false
}, {
  id: 'm3',
  threadId: 't2',
  senderId: 'u1',
  senderName: 'Alex Turner',
  senderType: 'artist',
  recipientId: 'u3',
  content: 'Hi, just checking if you received our application for the Neon Trees show?',
  timestamp: '2023-10-18T09:00:00',
  read: true
}, {
  id: 'm4',
  threadId: 't2',
  senderId: 'u3',
  senderName: 'Red River Productions',
  senderType: 'promoter',
  recipientId: 'u1',
  content: 'Yes we did! Do you have a tech rider we can review?',
  timestamp: '2023-10-18T10:15:00',
  read: true
}];