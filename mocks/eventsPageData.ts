
import { Event, EventDetail } from '../types';

export const EVENTS_LIST_MOCK: Event[] = [
  {
    id: 'e1',
    title: 'Global Maha Yagyam 2024',
    description: 'A massive 3-day spiritual gathering with over 10,000 meditators expected. Join us in creating a powerful energy field for global peace.',
    startDate: '2024-12-21',
    endDate: '2024-12-23',
    location: 'Kanha Shanti Vanam, Hyderabad',
    city: 'Hyderabad',
    imageUrl: 'https://picsum.photos/800/400?random=100',
    status: 'Upcoming',
    category: 'Yagyam',
    volunteersNeeded: 500,
    volunteersRegistered: 320
  },
  {
    id: 'e2',
    title: 'Himalayan Silence Retreat',
    description: 'A 7-day deep silence retreat in the lap of the Himalayas. Volunteers needed for kitchen and accommodation management.',
    startDate: '2024-05-10',
    endDate: '2024-05-17',
    location: 'Rishikesh, Uttarakhand',
    city: 'Rishikesh',
    imageUrl: 'https://picsum.photos/800/400?random=101',
    status: 'Upcoming',
    category: 'Retreat',
    volunteersNeeded: 50,
    volunteersRegistered: 45
  },
  {
    id: 'e3',
    title: 'Dhyana Maha Chakram',
    description: 'Annual mega meditation event. Assist with crowd control, food distribution, and stall management.',
    startDate: '2023-12-21',
    endDate: '2023-12-30',
    location: 'Amravati, AP',
    city: 'Amravati',
    imageUrl: 'https://picsum.photos/800/400?random=102',
    status: 'Completed',
    category: 'Rally',
    volunteersNeeded: 1000,
    volunteersRegistered: 1000
  },
  {
    id: 'e4',
    title: 'Kids Meditation Workshop',
    description: 'Weekend workshop for children aged 8-14. Volunteers needed to assist facilitators and manage activities.',
    startDate: '2024-01-20',
    endDate: '2024-01-21',
    location: 'Pyramid Valley International, Bangalore',
    city: 'Bangalore',
    imageUrl: 'https://picsum.photos/800/400?random=103',
    status: 'Upcoming',
    category: 'Workshop',
    volunteersNeeded: 20,
    volunteersRegistered: 5
  }
];

export const EVENT_DETAIL_MOCK: EventDetail = {
  ...EVENTS_LIST_MOCK[0], // Extends Global Maha Yagyam
  organizerId: 'u100', // Mock organizer ID
  schedule: [
    {
      id: 's1',
      startTime: '06:00 AM',
      endTime: '08:00 AM',
      title: 'Group Meditation',
      description: 'Mass meditation session at the main pyramid.',
      location: 'Main Hall'
    },
    {
      id: 's2',
      startTime: '10:00 AM',
      endTime: '01:00 PM',
      title: 'Wisdom Sharing by Masters',
      description: 'Talks by senior pyramid masters on science of spirituality.',
      location: 'Auditorium'
    },
    {
      id: 's3',
      startTime: '01:00 PM',
      endTime: '02:30 PM',
      title: 'Maha Prasadam',
      description: 'Lunch service for all attendees.',
      location: 'Dining Hall'
    },
    {
      id: 's4',
      startTime: '06:00 PM',
      endTime: '08:00 PM',
      title: 'Cultural Programs & Music',
      description: 'Flute meditation and classical dance performances.',
      location: 'Open Air Theatre'
    }
  ],
  zones: [
    {
      id: 'z1',
      name: 'Food & Dining (Annadhanam)',
      description: 'Managing the serving counters, queue management, and kitchen assistance.',
      leadName: 'Ramesh Gupta',
      requiredVolunteers: 150,
      assignedVolunteers: 120,
      isRegistered: false
    },
    {
      id: 'z2',
      name: 'Accommodation & Registration',
      description: 'Helping attendees find their dorms, check-in process, and luggage handling.',
      leadName: 'Sarah Jenkins',
      requiredVolunteers: 80,
      assignedVolunteers: 80, // Full
      isRegistered: false
    },
    {
      id: 'z3',
      name: 'Stage & Media',
      description: 'Assisting with sound setup, live streaming, and stage decoration.',
      leadName: 'Arjun Reddy',
      requiredVolunteers: 30,
      assignedVolunteers: 10,
      isRegistered: true // User already registered here
    },
    {
      id: 'z4',
      name: 'Crowd Control & Security',
      description: 'Ensuring orderly movement of lines and general safety.',
      leadName: 'Col. Pratap Singh',
      requiredVolunteers: 100,
      assignedVolunteers: 45,
      isRegistered: false
    },
    {
      id: 'z5',
      name: 'Sanitation & Hygiene',
      description: 'Keeping the premises clean and waste management.',
      leadName: 'Eco Team Lead',
      requiredVolunteers: 50,
      assignedVolunteers: 15,
      isRegistered: false
    }
  ]
};
