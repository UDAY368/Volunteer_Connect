
import { Notification, MessageThread } from '../types';

export const NOTIFICATIONS_MOCK: Notification[] = [
  {
    id: 'n1',
    type: 'System',
    title: 'Profile Badge Unlocked',
    text: 'Congratulations! You have earned the "Consistency King" badge for your 10-day streak.',
    time: '1 hour ago',
    isUnread: true,
    linkTo: 'leaderboard'
  },
  {
    id: 'n2',
    type: 'Announcement',
    title: 'Urgent: Volunteers Needed',
    text: 'We need 5 more volunteers for the Mega Meditation Camp setup in Mumbai tomorrow.',
    time: '3 hours ago',
    isUnread: true,
    linkTo: 'opportunities'
  },
  {
    id: 'n3',
    type: 'Message',
    title: 'New Message from Maria',
    text: 'Hey Rahul, can you check the translation draft?',
    time: '5 hours ago',
    isUnread: true,
    threadId: 't1'
  },
  {
    id: 'n4',
    type: 'System',
    title: 'Hours Approved',
    text: 'Your contribution of 4 hours for "Website React Developer" has been approved.',
    time: '1 day ago',
    isUnread: false,
    linkTo: 'my-impact'
  },
  {
    id: 'n5',
    type: 'Announcement',
    title: 'Master\'s Session Live',
    text: 'Join the live session now! Topic: The Power of Service.',
    time: '2 days ago',
    isUnread: false,
    linkTo: 'events'
  }
];

export const MESSAGE_THREADS_MOCK: MessageThread[] = [
  {
    id: 't1',
    participantId: 'u2',
    participantName: 'Maria Garcia',
    participantAvatar: 'https://picsum.photos/100/100?random=20',
    lastMessage: 'Hey Rahul, can you check the translation draft?',
    unreadCount: 1,
    updatedAt: '5 hours ago',
    messages: [
      {
        id: 'm1',
        senderId: 'u2',
        senderName: 'Maria Garcia',
        senderAvatar: 'https://picsum.photos/100/100?random=20',
        text: 'Hi Rahul, thanks for picking up the translation task.',
        timestamp: 'Yesterday 10:00 AM'
      },
      {
        id: 'm2',
        senderId: 'u1',
        senderName: 'Rahul Sharma',
        senderAvatar: 'https://picsum.photos/100/100?random=50',
        text: 'Happy to help! I will start working on it this weekend.',
        timestamp: 'Yesterday 10:15 AM'
      },
      {
        id: 'm3',
        senderId: 'u2',
        senderName: 'Maria Garcia',
        senderAvatar: 'https://picsum.photos/100/100?random=20',
        text: 'Hey Rahul, can you check the translation draft? I added some comments on the doc.',
        timestamp: '5 hours ago'
      }
    ]
  },
  {
    id: 't2',
    participantId: 'u5',
    participantName: 'Arjun Reddy',
    participantAvatar: 'https://picsum.photos/100/100?random=21',
    lastMessage: 'See you at the venue!',
    unreadCount: 0,
    updatedAt: '2 days ago',
    messages: [
      {
        id: 'm1',
        senderId: 'u5',
        senderName: 'Arjun Reddy',
        senderAvatar: 'https://picsum.photos/100/100?random=21',
        text: 'Are you coming for the setup tomorrow?',
        timestamp: '2 days ago 6:00 PM'
      },
      {
        id: 'm2',
        senderId: 'u1',
        senderName: 'Rahul Sharma',
        senderAvatar: 'https://picsum.photos/100/100?random=50',
        text: 'Yes, I will be there by 9 AM.',
        timestamp: '2 days ago 6:05 PM'
      },
      {
        id: 'm3',
        senderId: 'u5',
        senderName: 'Arjun Reddy',
        senderAvatar: 'https://picsum.photos/100/100?random=21',
        text: 'See you at the venue!',
        timestamp: '2 days ago 6:10 PM'
      }
    ]
  }
];
