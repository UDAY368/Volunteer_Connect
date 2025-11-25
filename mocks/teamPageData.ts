
import { Team, TeamMember, Shift } from '../types';

export const TEAMS_LIST_MOCK: Team[] = [
  {
    id: 't1',
    name: 'Event Logistics Team A',
    description: 'Responsible for venue setup and crowd management.',
    memberCount: 15,
    leadName: 'Rahul Sharma',
    nextEvent: 'Maha Yagyam (Dec 21)'
  },
  {
    id: 't2',
    name: 'Global Translation Wing',
    description: 'Translating spiritual content into 10+ languages.',
    memberCount: 42,
    leadName: 'Maria Garcia',
    nextEvent: 'Weekly Sync (Nov 24)'
  }
];

export const TEAM_MEMBERS_MOCK: TeamMember[] = [
  {
    id: 'm1',
    name: 'Arjun Reddy',
    email: 'arjun@example.com',
    phone: '+91 98765 43210',
    role: 'Core Volunteer',
    status: 'Active',
    avatarUrl: 'https://picsum.photos/100/100?random=201',
    totalHours: 120,
    lastActive: '2 days ago',
    availabilityStatus: 'Available'
  },
  {
    id: 'm2',
    name: 'Sarah Jenkins',
    email: 'sarah@example.com',
    phone: '+1 555 0123',
    role: 'Volunteer',
    status: 'Active',
    avatarUrl: 'https://picsum.photos/100/100?random=202',
    totalHours: 45,
    lastActive: 'Yesterday',
    availabilityStatus: 'Busy'
  },
  {
    id: 'm3',
    name: 'Wei Chen',
    email: 'wei@example.com',
    phone: '+86 139 1234 5678',
    role: 'Volunteer',
    status: 'Inactive',
    avatarUrl: 'https://picsum.photos/100/100?random=203',
    totalHours: 12,
    lastActive: '1 month ago',
    availabilityStatus: 'Unsure'
  },
  {
    id: 'm4',
    name: 'Priya Patel',
    email: 'priya@example.com',
    phone: '+91 99887 76655',
    role: 'Core Volunteer',
    status: 'Active',
    avatarUrl: 'https://picsum.photos/100/100?random=204',
    totalHours: 210,
    lastActive: 'Today',
    availabilityStatus: 'Available'
  },
  {
    id: 'm5',
    name: 'John Smith',
    email: 'john@example.com',
    phone: '+44 7700 900000',
    role: 'Volunteer',
    status: 'Active',
    avatarUrl: 'https://picsum.photos/100/100?random=205',
    totalHours: 5,
    lastActive: '3 days ago',
    availabilityStatus: 'Available'
  }
];

export const SHIFTS_MOCK: Shift[] = [
  {
    id: 's1',
    name: 'Morning Setup',
    time: '06:00 AM - 10:00 AM',
    requiredCount: 3,
    assignedMemberIds: ['m1', 'm4']
  },
  {
    id: 's2',
    name: 'Registration Desk',
    time: '09:00 AM - 01:00 PM',
    requiredCount: 2,
    assignedMemberIds: []
  },
  {
    id: 's3',
    name: 'Lunch Service',
    time: '12:00 PM - 03:00 PM',
    requiredCount: 5,
    assignedMemberIds: ['m5']
  }
];
