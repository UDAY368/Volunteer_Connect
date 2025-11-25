
import { Donation, FundedProject, DonorImpactStats } from '../types';

export const DONOR_STATS_MOCK: DonorImpactStats = {
  totalDonated: 12500,
  projectsSupported: 3,
  totalHoursFunded: 2500,
  livesTouchedEstimate: 1200
};

export const FUNDED_PROJECTS_MOCK: FundedProject[] = [
  {
    id: 'p1',
    title: 'Global Maha Yagyam 2024',
    description: 'Supporting infrastructure and food for 10,000 meditators.',
    totalFunded: 450000,
    goalAmount: 1000000,
    impactHoursEnabled: 1200,
    beneficiariesCount: 10000,
    topVolunteers: [
      { name: 'Rahul S', avatarUrl: 'https://picsum.photos/100/100?random=1' },
      { name: 'Priya V', avatarUrl: 'https://picsum.photos/100/100?random=2' }
    ],
    lastUpdate: {
      id: 'u1',
      date: '2023-11-20',
      title: 'Main stage construction started',
      description: 'Thanks to your donations, we have begun setting up the main pyramid stage.',
      imageUrl: 'https://picsum.photos/400/200?random=10'
    }
  },
  {
    id: 'p2',
    title: 'Village Meditation Schools',
    description: 'Providing books and mats for rural meditation centers.',
    totalFunded: 120000,
    goalAmount: 200000,
    impactHoursEnabled: 800,
    beneficiariesCount: 500,
    topVolunteers: [
      { name: 'Arjun R', avatarUrl: 'https://picsum.photos/100/100?random=3' }
    ],
    lastUpdate: {
      id: 'u2',
      date: '2023-11-15',
      title: '5 new centers opened',
      description: 'We successfully inaugurated centers in the Warangal district.'
    }
  }
];

export const DONATION_HISTORY_MOCK: Donation[] = [
  {
    id: 'd1',
    date: '2023-11-01',
    amount: 5000,
    currency: 'INR',
    projectName: 'Global Maha Yagyam 2024',
    status: 'Completed',
    receiptUrl: '#',
    type: 'One-Time'
  },
  {
    id: 'd2',
    date: '2023-10-01',
    amount: 2500,
    currency: 'INR',
    projectName: 'Village Meditation Schools',
    status: 'Completed',
    receiptUrl: '#',
    type: 'Recurring'
  },
  {
    id: 'd3',
    date: '2023-09-01',
    amount: 2500,
    currency: 'INR',
    projectName: 'Village Meditation Schools',
    status: 'Completed',
    receiptUrl: '#',
    type: 'Recurring'
  },
  {
    id: 'd4',
    date: '2023-08-15',
    amount: 2500,
    currency: 'INR',
    projectName: 'General Fund',
    status: 'Completed',
    receiptUrl: '#',
    type: 'One-Time'
  }
];