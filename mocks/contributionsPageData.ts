
import { ActiveTask, Contribution, UserStats } from '../types';

export const CONTRIBUTIONS_STATS: UserStats = {
  totalHours: 142.5,
  tasksCompleted: 24,
  impactScore: 1250,
  currentStreak: 12,
  badges: ['Seva Warrior', 'Consistency King', 'Global Helper', 'Tech Guru'],
  skills: []
};

export const ACTIVE_TASKS_MOCK: ActiveTask[] = [
  {
    id: 't1',
    title: 'Translate Meditation Guide to Spanish',
    role: 'Translator',
    nextSession: 'Deadline: Nov 25',
    location: 'Remote',
    progress: 60,
    totalCommittedHours: 10,
    loggedHours: 6
  },
  {
    id: 't2',
    title: 'Volunteer Coordinator for Maha Yagyam',
    role: 'Team Lead',
    nextSession: 'Meeting: Tomorrow 10 AM',
    location: 'Hyderabad',
    progress: 30,
    totalCommittedHours: 40,
    loggedHours: 12
  }
];

export const CONTRIBUTION_HISTORY_MOCK: Contribution[] = [
  {
    id: 'c1',
    taskId: 't1',
    taskTitle: 'Translate Meditation Guide to Spanish',
    date: '2023-11-20',
    hours: 2.5,
    status: 'Pending',
    notes: 'Translated chapters 4 and 5.'
  },
  {
    id: 'c2',
    taskId: 't2',
    taskTitle: 'Volunteer Coordinator for Maha Yagyam',
    date: '2023-11-18',
    hours: 4.0,
    status: 'Approved',
    notes: 'On-site venue inspection and team briefing.'
  },
  {
    id: 'c3',
    taskId: 't3',
    taskTitle: 'Social Media Graphic Design',
    date: '2023-11-15',
    hours: 1.5,
    status: 'Approved',
    notes: 'Created 3 posters for Instagram.'
  },
  {
    id: 'c4',
    taskId: 't2',
    taskTitle: 'Volunteer Coordinator for Maha Yagyam',
    date: '2023-11-12',
    hours: 3.0,
    status: 'Rejected',
    notes: 'Hours logged for travel time (policy only allows active duty).'
  },
  {
    id: 'c5',
    taskId: 't4',
    taskTitle: 'Teaching Meditation to Kids',
    date: '2023-11-10',
    hours: 2.0,
    status: 'Approved',
    notes: 'Session at Govt School, Bangalore.'
  }
];
