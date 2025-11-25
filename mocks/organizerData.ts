
import { LogisticsTask, BudgetItem, Vendor } from '../types';

export const LOGISTICS_TASKS_MOCK: LogisticsTask[] = [
  {
    id: 'l1',
    title: 'Finalize Sound System Vendor',
    assignee: 'Arjun Reddy',
    deadline: '2023-12-01',
    status: 'Completed'
  },
  {
    id: 'l2',
    title: 'Order 5000 Eco-friendly Plates',
    assignee: 'Sarah Jenkins',
    deadline: '2023-12-05',
    status: 'In Progress'
  },
  {
    id: 'l3',
    title: 'Coordinate Pickup for Master',
    assignee: 'Rahul Sharma',
    deadline: '2023-12-15',
    status: 'Pending'
  },
  {
    id: 'l4',
    title: 'Print Volunteer ID Cards',
    assignee: 'Priya V',
    deadline: '2023-12-10',
    status: 'Pending'
  }
];

export const BUDGET_MOCK: BudgetItem[] = [
  { id: 'b1', category: 'Venue & Infrastructure', planned: 500000, actual: 480000 },
  { id: 'b2', category: 'Food & Beverages', planned: 300000, actual: 310000 },
  { id: 'b3', category: 'Sound & Lighting', planned: 150000, actual: 150000 },
  { id: 'b4', category: 'Marketing & Prints', planned: 50000, actual: 45000 },
  { id: 'b5', category: 'Transport', planned: 100000, actual: 80000 }
];

export const VENDORS_MOCK: Vendor[] = [
  {
    id: 'v1',
    name: 'Pure Satvik Catering',
    serviceType: 'Food',
    contactName: 'Ramesh Chef',
    phone: '+91 9988776655',
    status: 'Contracted'
  },
  {
    id: 'v2',
    name: 'Deco Sounds',
    serviceType: 'Audio/Visual',
    contactName: 'David Sound',
    phone: '+91 8877665544',
    status: 'Paid'
  },
  {
    id: 'v3',
    name: 'City Tent House',
    serviceType: 'Infrastructure',
    contactName: 'Mr. Tent',
    phone: '+91 7766554433',
    status: 'Pending'
  }
];
