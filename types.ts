
import React from 'react';

// User Roles
export enum UserRole {
  VOLUNTEER = 'VOLUNTEER',
  COORDINATOR = 'COORDINATOR',
  MASTER = 'MASTER',
  ADMIN = 'ADMIN',
  EVENT_ORGANIZER = 'EVENT_ORGANIZER',
  DONOR = 'DONOR'
}

// Opportunity / Task Types
export interface Opportunity {
  id: string;
  title: string;
  description: string;
  location: 'Remote' | 'On-site' | 'Hybrid';
  city?: string;
  skills: string[];
  date: string;
  urgency: 'Low' | 'Medium' | 'High';
  hoursEstimate: number;
  imageUrl: string;
  postedBy: string;
  // New fields for Discover Page
  matchScore?: number;
  category?: string; // e.g., 'Translation', 'Event', 'Teaching'
  coordinates?: { lat: number; lng: number };
}

export interface TaskDetail extends Opportunity {
  fullDescription: string;
  responsibilities: string[];
  prerequisites: string[];
  trainingResources: { title: string; url: string }[];
  host: {
    name: string;
    organization: string;
    avatarUrl: string;
    contactEmail: string;
  };
}

export interface TaskTeamMember {
  id: string;
  name: string;
  role: string; // 'Leader', 'Volunteer'
  avatarUrl: string;
  isLeader?: boolean;
}

export interface TaskComment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: string;
}

export interface ApplicationPayload {
  userId: string;
  taskId: string;
  preferredTimes: string[];
  expectedHours: number;
  message: string;
}

export type SortOption = 'relevance' | 'newest' | 'nearest' | 'impact';

export interface OpportunityFilters {
  query: string;
  skills: string[];
  location: string;
  isOnline: boolean;
  dateRange: { start: string | null; end: string | null };
  minHours: number;
  maxHours: number;
  radius: number; // in km
  categories: string[];
  urgency: string[];
}

// User Profile Stats (Gamification)
export interface UserStats {
  totalHours: number;
  tasksCompleted: number;
  impactScore: number;
  currentStreak: number;
  badges: string[];
  skills: string[];
}

// User Profile Types
export interface Skill {
  name: string;
  level: 1 | 2 | 3 | 4 | 5; // 1=Beginner, 5=Expert
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string; // preview url
}

export interface ActivityLog {
  id: string;
  title: string;
  date: string;
  hours: number;
  status: 'Completed' | 'Pending';
}

export interface AvailabilityGrid {
  // 7 days x 3 slots (Morning, Afternoon, Evening)
  // key format: "mon-morning", "wed-evening"
  [key: string]: boolean;
}

export interface PrivacySettings {
  showProfile: boolean;
  showContact: boolean;
  showActivity: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string;
  role: UserRole;
  location: string;
  avatarUrl: string;
  reputation: number; // 0-5 stars
  about: string;
  languages: string[];
  timezone: string;
  skills: Skill[];
  availability: AvailabilityGrid;
  certifications: Certification[];
  recentActivity: ActivityLog[];
  privacy: PrivacySettings;
}

export interface NavItem {
  label: string;
  icon: React.ReactNode;
  id: string;
}

// Gemini Chat Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
  isTyping?: boolean;
}

// --- Home Page Specific Types ---

export interface SpotlightItem {
  id: string;
  type: 'event' | 'task' | 'notice';
  title: string;
  description: string;
  dateOrTime: string;
  imageUrl?: string;
  ctaLabel: string;
  ctaLink: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string; // lucide icon name or url
}

export interface HomeUserSummary {
  hoursThisMonth: number;
  activeTasks: number;
  topBadges: Badge[];
}

export interface AutocompleteOptions {
  skills: string[];
  locations: string[];
  languages: string[];
}

export interface HomeData {
  spotlights: SpotlightItem[];
  userSummary: HomeUserSummary;
  autocomplete: AutocompleteOptions;
  announcements: { id: string; text: string; link: string }[];
}

// --- Contribution / Workbench Types ---

export type ContributionStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Contribution {
  id: string;
  taskId: string;
  taskTitle: string;
  date: string;
  hours: number;
  status: ContributionStatus;
  notes?: string;
  proofUrl?: string; // Optional image/doc proof
}

export interface ActiveTask {
  id: string;
  title: string;
  role: string;
  nextSession?: string;
  location: string;
  progress: number; // 0-100% based on commitment
  totalCommittedHours: number;
  loggedHours: number;
}

// --- Leaderboard & Rewards Types ---

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatarUrl: string;
  location: string;
  hours: number;
  points: number;
  topBadge?: string; // Icon name
}

export interface BadgeProgress {
  id: string;
  name: string;
  description: string;
  criteria: string;
  icon: string; // Lucide icon name
  current: number;
  target: number;
  achieved: boolean;
  unlockedDate?: string;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  imageUrl: string;
  category: 'Physical' | 'Digital' | 'Experience';
}

// --- Events Types ---

export type EventStatus = 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';
export type EventCategory = 'Retreat' | 'Rally' | 'Yagyam' | 'Workshop' | 'Service Camp';

export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  city?: string;
  imageUrl: string;
  status: EventStatus;
  category: EventCategory;
  volunteersNeeded: number;
  volunteersRegistered: number;
}

export interface EventZone {
  id: string;
  name: string;
  description: string;
  leadName: string;
  requiredVolunteers: number;
  assignedVolunteers: number;
  isRegistered?: boolean;
}

export interface EventSession {
  id: string;
  startTime: string;
  endTime: string;
  title: string;
  description: string;
  location: string;
}

export interface EventDetail extends Event {
  organizerId: string;
  schedule: EventSession[];
  zones: EventZone[];
}

// --- Team Management Types ---

export interface Team {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  leadName: string;
  nextEvent?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Leader' | 'Core Volunteer' | 'Volunteer';
  status: 'Active' | 'Inactive';
  avatarUrl: string;
  totalHours: number;
  lastActive: string;
  availabilityStatus: 'Available' | 'Busy' | 'Unsure';
}

export interface AttendanceRecord {
  memberId: string;
  status: 'Present' | 'Absent' | 'Excused' | 'Late';
  checkInTime?: string;
}

export interface Shift {
  id: string;
  name: string;
  time: string;
  requiredCount: number;
  assignedMemberIds: string[];
}

// --- Master Panel Types ---

export interface MasterStats {
  activeRequests: number;
  pendingApprovals: number;
  recentEndorsements: number;
  totalVolunteersInfluenced: number;
}

export interface VolunteerRequest {
  id: string;
  programName: string;
  description: string;
  dates: { start: string; end: string };
  rolesNeeded: string[];
  skills: string[];
  languages: string[];
  expectedHours: number;
  countRequired: number;
  status: 'Active' | 'Closed' | 'Draft';
  createdAt: string;
}

export interface Endorsement {
  id: string;
  volunteerId: string;
  volunteerName: string;
  volunteerAvatar: string;
  rating: number; // 1-5
  note: string;
  isPublic: boolean;
  date: string;
}

// --- Organizer Dashboard Types ---

export interface LogisticsTask {
  id: string;
  title: string;
  assignee: string; // name or user id
  deadline: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

export interface BudgetItem {
  id: string;
  category: string;
  planned: number;
  actual: number;
}

export interface Vendor {
  id: string;
  name: string;
  serviceType: string;
  contactName: string;
  phone: string;
  status: 'Contracted' | 'Pending' | 'Paid';
}

export interface OrganizerEventStats {
  totalEvents: number;
  totalVolunteers: number;
  avgCompletionRate: number;
}

// --- Admin Dashboard Types ---

export interface AdminStats {
  totalVolunteers: number;
  totalHoursLogged: number;
  activeEvents: number;
  donationsReceived: number;
  hoursTrend: number[]; // Array for chart
  volunteersTrend: number[]; // Array for chart
}

export interface UserManagementItem {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Suspended';
  joinedDate: string;
}

export interface RoleRequest {
  id: string;
  userId: string;
  userName: string;
  currentRole: UserRole;
  requestedRole: UserRole;
  reason: string;
  date: string;
}

export interface AbuseReport {
  id: string;
  reportedUserId: string;
  reportedUserName: string;
  reporterName: string;
  reason: string;
  date: string;
  status: 'Pending' | 'Resolved';
}

export interface SystemConfig {
  maintenanceMode: boolean;
  betaFeatures: boolean;
  aiPromptTemplate: string;
}

// --- Donor Dashboard Types ---

export interface Donation {
  id: string;
  date: string;
  amount: number;
  currency: string;
  projectName: string;
  status: 'Completed' | 'Processing';
  receiptUrl: string;
  type: 'One-Time' | 'Recurring';
}

export interface ProjectUpdate {
  id: string;
  date: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface FundedProject {
  id: string;
  title: string;
  description: string;
  totalFunded: number;
  goalAmount: number;
  impactHoursEnabled: number;
  beneficiariesCount: number;
  topVolunteers: { name: string; avatarUrl: string }[];
  lastUpdate: ProjectUpdate;
}

export interface DonorImpactStats {
  totalDonated: number;
  projectsSupported: number;
  totalHoursFunded: number;
  livesTouchedEstimate: number;
}

// --- Notifications & Messaging Types ---

export type NotificationType = 'Announcement' | 'Message' | 'System';

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  attachments?: { name: string; url: string }[];
}

export interface MessageThread {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  unreadCount: number;
  updatedAt: string;
  messages: Message[]; // In real app, messages might be fetched separately
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  text: string;
  time: string; // e.g., '2 hours ago'
  isUnread: boolean;
  linkTo?: string; // route
  threadId?: string; // if type is Message
}

// --- Account Settings Types ---

export interface UserSession {
  id: string;
  device: string;
  browser: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface ConnectedAccount {
  provider: 'Google' | 'Apple' | 'SSO';
  connected: boolean;
  email?: string;
}

export interface NotificationPreferences {
  email: {
    announcements: boolean;
    messages: boolean;
    reminders: boolean;
  };
  push: {
    announcements: boolean;
    messages: boolean;
    reminders: boolean;
  };
  sms: {
    urgentAlerts: boolean;
  };
}

export interface AccountSettings {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    timezone: string;
    language: string;
  };
  notifications: NotificationPreferences;
  security: {
    twoFactorEnabled: boolean;
    lastPasswordChange: string;
  };
  connectedAccounts: ConnectedAccount[];
  sessions: UserSession[];
}