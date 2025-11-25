
import { LeaderboardEntry, BadgeProgress, Reward } from '../types';

export const LEADERBOARD_MOCK: LeaderboardEntry[] = [
  {
    rank: 1,
    userId: 'u101',
    name: 'Priya Venkatesh',
    avatarUrl: 'https://picsum.photos/100/100?random=30',
    location: 'Bangalore, India',
    hours: 245,
    points: 3200,
    topBadge: 'Crown'
  },
  {
    rank: 2,
    userId: 'u102',
    name: 'David Miller',
    avatarUrl: 'https://picsum.photos/100/100?random=31',
    location: 'London, UK',
    hours: 210,
    points: 2850,
    topBadge: 'Globe'
  },
  {
    rank: 3,
    userId: 'u103',
    name: 'Ananya Gupta',
    avatarUrl: 'https://picsum.photos/100/100?random=32',
    location: 'Delhi, India',
    hours: 198,
    points: 2600,
    topBadge: 'Zap'
  },
  {
    rank: 4,
    userId: 'u104',
    name: 'John Doe',
    avatarUrl: 'https://picsum.photos/100/100?random=33',
    location: 'New York, USA',
    hours: 150,
    points: 1900,
    topBadge: 'Star'
  },
  {
    rank: 5,
    userId: 'u1',
    name: 'Rahul Sharma', // Current User
    avatarUrl: 'https://picsum.photos/100/100?random=50',
    location: 'Bangalore, India',
    hours: 142,
    points: 1250,
    topBadge: 'Heart'
  },
  {
    rank: 6,
    userId: 'u105',
    name: 'S Mei Ling',
    avatarUrl: 'https://picsum.photos/100/100?random=34',
    location: 'Singapore',
    hours: 120,
    points: 1100
  },
  {
    rank: 7,
    userId: 'u106',
    name: 'Carlos Rodriguez',
    avatarUrl: 'https://picsum.photos/100/100?random=35',
    location: 'Madrid, Spain',
    hours: 115,
    points: 1050
  },
  {
    rank: 8,
    userId: 'u107',
    name: 'Fatima Al-Sayed',
    avatarUrl: 'https://picsum.photos/100/100?random=36',
    location: 'Dubai, UAE',
    hours: 90,
    points: 800
  }
];

export const BADGES_PROGRESS_MOCK: BadgeProgress[] = [
  {
    id: 'b1',
    name: 'Seva Warrior',
    description: 'Awarded for consistent volunteering efforts.',
    criteria: 'Complete 100 hours of service',
    icon: 'Sword',
    current: 142,
    target: 100,
    achieved: true,
    unlockedDate: '2023-10-15'
  },
  {
    id: 'b2',
    name: 'Event Master',
    description: 'Expertise in managing large gatherings.',
    criteria: 'Participate in 5 Global Events',
    icon: 'Tent',
    current: 3,
    target: 5,
    achieved: false
  },
  {
    id: 'b3',
    name: 'Global Connector',
    description: 'Connecting with volunteers across borders.',
    criteria: 'Collaborate with volunteers from 3 different countries',
    icon: 'Globe',
    current: 1,
    target: 3,
    achieved: false
  },
  {
    id: 'b4',
    name: 'Consistency King',
    description: 'Showing up when it matters most.',
    criteria: 'Maintain a 10-day streak',
    icon: 'Flame',
    current: 12,
    target: 10,
    achieved: true,
    unlockedDate: '2023-11-01'
  },
  {
    id: 'b5',
    name: 'Teaching Star',
    description: 'Sharing wisdom with the next generation.',
    criteria: 'Conduct 10 teaching sessions',
    icon: 'BookOpen',
    current: 8,
    target: 10,
    achieved: false
  }
];

export const REWARDS_MOCK: Reward[] = [
  {
    id: 'r1',
    title: 'Meditation Retreat Discount',
    description: 'Get 20% off on the next Global Silence Retreat ticket.',
    pointsCost: 1000,
    imageUrl: 'https://picsum.photos/200/200?random=80',
    category: 'Experience'
  },
  {
    id: 'r2',
    title: 'Signed Book by Master',
    description: 'A physical copy of "The Science of Soul" signed by the founder.',
    pointsCost: 2500,
    imageUrl: 'https://picsum.photos/200/200?random=81',
    category: 'Physical'
  },
  {
    id: 'r3',
    title: 'Advanced Workshop Access',
    description: 'Unlock exclusive online workshop on Astral Travel.',
    pointsCost: 500,
    imageUrl: 'https://picsum.photos/200/200?random=82',
    category: 'Digital'
  },
  {
    id: 'r4',
    title: 'Volunteer T-Shirt',
    description: 'Official organic cotton t-shirt with PSSM logo.',
    pointsCost: 800,
    imageUrl: 'https://picsum.photos/200/200?random=83',
    category: 'Physical'
  }
];
