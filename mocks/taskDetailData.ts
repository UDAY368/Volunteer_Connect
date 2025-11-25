
import { TaskDetail, TaskTeamMember, TaskComment } from '../types';

export const TASK_DETAIL_MOCK: TaskDetail = {
  id: '1',
  title: 'Translate Meditation Guide to Spanish',
  description: 'We need a fluent Spanish speaker to translate a 10-page guide for the upcoming global retreat. The content focuses on breathwork techniques and Anapanasati meditation basics.',
  fullDescription: `
    This is a critical project for our upcoming Global Spiritual Retreat in Mexico. We have a comprehensive 10-page guide titled "The Science of Breath" that needs to be translated from English to Spanish.
    
    The guide includes technical spiritual terms, so a deep understanding of PSSM concepts is highly preferred. The translation will be used for over 500 participants attending the retreat.
    
    You will be working closely with the Content Team who will provide the glossary of terms.
  `,
  location: 'Remote',
  skills: ['Translation', 'Spanish', 'Writing', 'Spiritual Knowledge'],
  date: '2023-11-15',
  urgency: 'Medium',
  hoursEstimate: 5,
  imageUrl: 'https://picsum.photos/800/400?random=1',
  postedBy: 'Global Content Team',
  matchScore: 95,
  responsibilities: [
    'Translate 10 pages of English text to Spanish.',
    'Ensure spiritual terminology is accurately conveyed.',
    'Proofread for grammar and flow.',
    'Collaborate with the review team for final approval.'
  ],
  prerequisites: [
    'Fluent in Spanish (Native preferred).',
    'Previous experience with translation is a plus.',
    'Familiarity with "The Science of Breath" concepts.'
  ],
  trainingResources: [
    { title: 'PSSM Spanish Glossary', url: '#' },
    { title: 'Translation Style Guide', url: '#' }
  ],
  host: {
    name: 'Maria Garcia',
    organization: 'Global Content Wing',
    avatarUrl: 'https://picsum.photos/100/100?random=20',
    contactEmail: 'maria@pssm.org'
  }
};

export const TASK_TEAM_MOCK: TaskTeamMember[] = [
  {
    id: 'u2',
    name: 'Maria Garcia',
    role: 'Coordinator',
    avatarUrl: 'https://picsum.photos/100/100?random=20',
    isLeader: true
  },
  {
    id: 'u3',
    name: 'Arjun Reddy',
    role: 'Volunteer',
    avatarUrl: 'https://picsum.photos/100/100?random=21'
  },
  {
    id: 'u4',
    name: 'Sarah Jones',
    role: 'Volunteer',
    avatarUrl: 'https://picsum.photos/100/100?random=22'
  }
];

export const TASK_COMMENTS_MOCK: TaskComment[] = [
  {
    id: 'cm1',
    userId: 'u3',
    userName: 'Arjun Reddy',
    userAvatar: 'https://picsum.photos/100/100?random=21',
    text: 'Is there a specific deadline for the first draft?',
    timestamp: '2 hours ago'
  },
  {
    id: 'cm2',
    userId: 'u2',
    userName: 'Maria Garcia',
    userAvatar: 'https://picsum.photos/100/100?random=20',
    text: 'Ideally, we would like the first 5 pages by Wednesday.',
    timestamp: '1 hour ago'
  }
];
