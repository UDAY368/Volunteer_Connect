
import { MasterStats, VolunteerRequest, Endorsement } from '../types';

export const MASTER_STATS_MOCK: MasterStats = {
  activeRequests: 4,
  pendingApprovals: 12,
  recentEndorsements: 8,
  totalVolunteersInfluenced: 350
};

export const MASTER_REQUESTS_MOCK: VolunteerRequest[] = [
  {
    id: 'req1',
    programName: 'Silence Retreat 2024',
    description: 'Need dedicated volunteers for kitchen and hall management during the silence retreat.',
    dates: { start: '2024-05-10', end: '2024-05-17' },
    rolesNeeded: ['Kitchen Helper', 'Hall Monitor'],
    skills: ['Cooking', 'Discipline'],
    languages: ['English', 'Hindi'],
    expectedHours: 40,
    countRequired: 15,
    status: 'Active',
    createdAt: '2023-11-15'
  },
  {
    id: 'req2',
    programName: 'Youth Meditation Workshop',
    description: 'Facilitators needed to guide youth in basic Anapanasati.',
    dates: { start: '2024-02-20', end: '2024-02-22' },
    rolesNeeded: ['Facilitator', 'Coordinator'],
    skills: ['Teaching', 'Public Speaking'],
    languages: ['English', 'Telugu'],
    expectedHours: 12,
    countRequired: 5,
    status: 'Active',
    createdAt: '2023-11-18'
  },
  {
    id: 'req3',
    programName: 'Online Satsang Series',
    description: 'Tech support for weekly zoom sessions.',
    dates: { start: '2023-12-01', end: '2024-01-01' },
    rolesNeeded: ['Tech Support'],
    skills: ['Zoom', 'OBS'],
    languages: ['English'],
    expectedHours: 4,
    countRequired: 2,
    status: 'Closed',
    createdAt: '2023-10-01'
  }
];

export const RECENT_ENDORSEMENTS_MOCK: Endorsement[] = [
  {
    id: 'end1',
    volunteerId: 'u101',
    volunteerName: 'Priya Venkatesh',
    volunteerAvatar: 'https://picsum.photos/100/100?random=30',
    rating: 5,
    note: 'Exceptional dedication during the Maha Yagyam.',
    isPublic: true,
    date: '2023-11-20'
  },
  {
    id: 'end2',
    volunteerId: 'u1',
    volunteerName: 'Rahul Sharma',
    volunteerAvatar: 'https://picsum.photos/100/100?random=50',
    rating: 4,
    note: 'Great technical skills, needs to improve punctuality slightly.',
    isPublic: false,
    date: '2023-11-18'
  }
];
