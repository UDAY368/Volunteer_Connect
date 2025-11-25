import { Opportunity, UserRole, UserStats } from './types';

export const MOCK_USER_STATS: UserStats = {
  totalHours: 124,
  tasksCompleted: 18,
  impactScore: 850,
  currentStreak: 5,
  badges: ['Early Adopter', 'Seva Warrior', 'Event Master'],
  skills: ['Event Management', 'Translation', 'Social Media'],
};

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: '1',
    title: 'Translate Meditation Guide to Spanish',
    description: 'We need a fluent Spanish speaker to translate a 10-page guide for the upcoming global retreat.',
    location: 'Remote',
    skills: ['Translation', 'Spanish', 'Writing'],
    date: '2023-11-15',
    urgency: 'Medium',
    hoursEstimate: 5,
    imageUrl: 'https://picsum.photos/400/200?random=1',
    postedBy: 'Global Content Team'
  },
  {
    id: '2',
    title: 'Volunteer Coordinator for Maha Yagyam',
    description: 'Lead a team of 10 volunteers for crowd control and food distribution at the city center event.',
    location: 'On-site',
    city: 'Hyderabad',
    skills: ['Leadership', 'Crowd Control', 'Logistics'],
    date: '2023-12-01',
    urgency: 'High',
    hoursEstimate: 8,
    imageUrl: 'https://picsum.photos/400/200?random=2',
    postedBy: 'Hyderabad Chapter'
  },
  {
    id: '3',
    title: 'Social Media Graphic Design',
    description: 'Create 5 instagram posts for the "Dhyana for All" campaign.',
    location: 'Remote',
    skills: ['Graphic Design', 'Canva', 'Creativity'],
    date: '2023-11-20',
    urgency: 'Low',
    hoursEstimate: 3,
    imageUrl: 'https://picsum.photos/400/200?random=3',
    postedBy: 'Digital Media Wing'
  },
  {
    id: '4',
    title: 'Teaching Meditation to Kids',
    description: 'Conduct a 1-hour session for school children.',
    location: 'On-site',
    city: 'Bangalore',
    skills: ['Teaching', 'Public Speaking', 'Patience'],
    date: '2023-11-18',
    urgency: 'Medium',
    hoursEstimate: 2,
    imageUrl: 'https://picsum.photos/400/200?random=4',
    postedBy: 'PSSM Schools'
  }
];

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.VOLUNTEER]: 'Volunteer (Sevak)',
  [UserRole.COORDINATOR]: 'Coordinator',
  [UserRole.MASTER]: 'Master / Mentor',
  [UserRole.ADMIN]: 'Global Admin',
  [UserRole.EVENT_ORGANIZER]: 'Event Organizer',
  [UserRole.DONOR]: 'Donor',
};