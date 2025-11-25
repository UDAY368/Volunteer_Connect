
import { AccountSettings } from '../types';

export const ACCOUNT_SETTINGS_MOCK: AccountSettings = {
  personalInfo: {
    name: 'Rahul Sharma',
    email: 'rahul.sharma@example.com',
    phone: '+91 98765 43210',
    timezone: 'IST (UTC+05:30)',
    language: 'English',
  },
  notifications: {
    email: {
      announcements: true,
      messages: true,
      reminders: false,
    },
    push: {
      announcements: true,
      messages: true,
      reminders: true,
    },
    sms: {
      urgentAlerts: true,
    },
  },
  security: {
    twoFactorEnabled: false,
    lastPasswordChange: '2023-09-15',
  },
  connectedAccounts: [
    { provider: 'Google', connected: true, email: 'rahul.sharma@gmail.com' },
    { provider: 'Apple', connected: false },
    { provider: 'SSO', connected: false },
  ],
  sessions: [
    {
      id: 's1',
      device: 'MacBook Pro',
      browser: 'Chrome 119.0',
      location: 'Bangalore, India',
      lastActive: 'Just now',
      isCurrent: true,
    },
    {
      id: 's2',
      device: 'iPhone 13',
      browser: 'Volunteer Connect App',
      location: 'Bangalore, India',
      lastActive: '2 hours ago',
      isCurrent: false,
    },
    {
      id: 's3',
      device: 'Windows PC',
      browser: 'Firefox',
      location: 'Hyderabad, India',
      lastActive: '5 days ago',
      isCurrent: false,
    },
  ],
};
