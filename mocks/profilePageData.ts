
import { UserProfile, UserRole } from '../types';

export const MOCK_USER_PROFILE: UserProfile = {
  id: 'u1',
  fullName: 'Rahul Sharma',
  role: UserRole.VOLUNTEER,
  location: 'Bangalore, India',
  avatarUrl: 'https://picsum.photos/200/200?random=50',
  reputation: 4.8,
  about: 'Software engineer by day, seeker by night. I have been practicing Anapanasati for 5 years and love to contribute to web development and teaching initiatives.',
  languages: ['English', 'Hindi', 'Kannada', 'Telugu'],
  timezone: 'IST (UTC+05:30)',
  skills: [
    { name: 'Web Development', level: 5 },
    { name: 'Teaching', level: 3 },
    { name: 'Event Management', level: 2 },
    { name: 'Translation', level: 4 }
  ],
  availability: {
    'mon-evening': true,
    'wed-morning': true,
    'sat-morning': true,
    'sat-afternoon': true,
    'sun-morning': true
  },
  certifications: [
    {
      id: 'c1',
      name: 'Certified Meditation Instructor',
      issuer: 'PSSM Global',
      date: '2022-08-15',
      url: '#'
    },
    {
      id: 'c2',
      name: 'First Aid Basic',
      issuer: 'Red Cross',
      date: '2021-05-10',
      url: '#'
    }
  ],
  recentActivity: [
    { id: 'a1', title: 'Website React Developer', date: '2023-11-10', hours: 4, status: 'Completed' },
    { id: 'a2', title: 'Meditation for Kids', date: '2023-11-05', hours: 2, status: 'Completed' },
    { id: 'a3', title: 'Global Event Planning', date: '2023-10-28', hours: 5, status: 'Completed' }
  ],
  privacy: {
    showProfile: true,
    showContact: false,
    showActivity: true
  }
};
