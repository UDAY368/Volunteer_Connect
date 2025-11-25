
import { AdminStats, UserManagementItem, RoleRequest, AbuseReport, SystemConfig, UserRole } from '../types';

export const ADMIN_STATS_MOCK: AdminStats = {
  totalVolunteers: 1250,
  totalHoursLogged: 45000,
  activeEvents: 8,
  donationsReceived: 2500000,
  hoursTrend: [120, 150, 180, 200, 250, 300, 280, 320, 350, 400, 420, 450],
  volunteersTrend: [50, 60, 80, 100, 120, 150, 180, 220, 260, 300, 350, 400]
};

export const USER_MANAGEMENT_MOCK: UserManagementItem[] = [
  {
    id: 'u1',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    role: UserRole.VOLUNTEER,
    status: 'Active',
    joinedDate: '2023-01-15'
  },
  {
    id: 'u2',
    name: 'Maria Garcia',
    email: 'maria@example.com',
    role: UserRole.COORDINATOR,
    status: 'Active',
    joinedDate: '2023-02-20'
  },
  {
    id: 'u3',
    name: 'John Smith',
    email: 'john.s@example.com',
    role: UserRole.VOLUNTEER,
    status: 'Suspended',
    joinedDate: '2023-03-10'
  },
  {
    id: 'u4',
    name: 'Sarah Lee',
    email: 'sarah.lee@example.com',
    role: UserRole.EVENT_ORGANIZER,
    status: 'Active',
    joinedDate: '2022-11-05'
  }
];

export const ROLE_REQUESTS_MOCK: RoleRequest[] = [
  {
    id: 'req1',
    userId: 'u5',
    userName: 'Amit Patel',
    currentRole: UserRole.VOLUNTEER,
    requestedRole: UserRole.COORDINATOR,
    reason: 'I have been leading the Mumbai team informally for 3 months and would like official access.',
    date: '2023-11-20'
  },
  {
    id: 'req2',
    userId: 'u6',
    userName: 'Emily Chen',
    currentRole: UserRole.COORDINATOR,
    requestedRole: UserRole.EVENT_ORGANIZER,
    reason: 'Organizing the upcoming Peace Rally in Singapore.',
    date: '2023-11-18'
  }
];

export const ABUSE_REPORTS_MOCK: AbuseReport[] = [
  {
    id: 'rep1',
    reportedUserId: 'u7',
    reportedUserName: 'Spam Bot',
    reporterName: 'Rahul Sharma',
    reason: 'Posting commercial ads in the discussion forum.',
    date: '2023-11-21',
    status: 'Pending'
  }
];

export const SYSTEM_CONFIG_MOCK: SystemConfig = {
  maintenanceMode: false,
  betaFeatures: true,
  aiPromptTemplate: 'You are a helpful Seva Guide. Focus on empathy and service.'
};
