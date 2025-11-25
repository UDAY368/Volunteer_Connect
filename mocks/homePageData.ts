
import { HomeData } from '../types';

export const HOME_PAGE_MOCK: HomeData = {
  spotlights: [
    {
      id: '1',
      type: 'event',
      title: 'Global Maha Yagyam 2024',
      description: 'Join over 10,000 meditators in Hyderabad for 3 days of intense silence and service.',
      dateOrTime: 'Dec 21-23, 2024',
      imageUrl: 'https://picsum.photos/800/400?random=10',
      ctaLabel: 'Register to Serve',
      ctaLink: '/events/maha-yagyam'
    },
    {
      id: '2',
      type: 'task',
      title: 'Urgent: Translation for Master\'s Guide',
      description: 'Need 5 volunteers fluent in Spanish and French for immediate translation work.',
      dateOrTime: 'Deadline: 24 Hours',
      imageUrl: 'https://picsum.photos/800/400?random=11',
      ctaLabel: 'Apply Now',
      ctaLink: '/tasks/translation'
    },
    {
      id: '3',
      type: 'notice',
      title: 'Message from the Founder',
      description: 'A special video message on the importance of "Seva" in daily life.',
      dateOrTime: 'Posted 2 hours ago',
      imageUrl: 'https://picsum.photos/800/400?random=12',
      ctaLabel: 'Watch Video',
      ctaLink: '/media/founder-message'
    }
  ],
  userSummary: {
    hoursThisMonth: 12,
    activeTasks: 3,
    topBadges: [
      { id: 'b1', name: 'Seva Warrior', icon: 'Sword' },
      { id: 'b2', name: 'Early Bird', icon: 'Sun' },
      { id: 'b3', name: 'Team Player', icon: 'Users' }
    ]
  },
  autocomplete: {
    skills: ['Event Management', 'Translation', 'Cooking', 'Web Development', 'Photography', 'Crowd Control', 'Teaching', 'First Aid'],
    locations: ['Hyderabad', 'Bangalore', 'Online', 'Delhi', 'Mumbai', 'Chennai', 'USA', 'UK', 'Australia'],
    languages: ['English', 'Hindi', 'Telugu', 'Tamil', 'Spanish', 'French', 'Kannada']
  },
  announcements: [
    { id: 'a1', text: 'New volunteer guidelines released for 2024.', link: '/guidelines' },
    { id: 'a2', text: 'Master\'s live session tonight at 8 PM IST.', link: '/live' }
  ]
};
