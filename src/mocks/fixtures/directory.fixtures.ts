// src/mocks/fixtures/directory.fixtures.ts
import type { UserAnalytics, User } from '@/types/directory.types';

export const ANALYTICS_FIXTURE: UserAnalytics = {
  stats: {
    totalUsers: { value: '4560', trend: '+18.5%', isUp: true },
    activeUsers: { value: '3000', trend: '+18.5%', isUp: true },
    newUsers: { value: '1560', trend: '-12.3%', isUp: false },
    androidUsers: { value: '2500', trend: '-12.3%', isUp: false },
    iosUsers: { value: '2250', trend: '+18.5%', isUp: true },
  },
  funnel: [
    { label: 'Registered', value: '92%', count: '15,620', color: '#A78BFA' },
    { label: 'Account Created', value: '63%', count: '9,680', color: '#60A5FA' },
    { label: 'Phone Verified', value: '47%', count: '7,920', color: '#34D399' },
    { label: 'First Ride Booked', value: '28%', count: '2,250', color: '#FBBF24' },
    { label: 'First Ride Completed', value: '19%', count: '1,180', color: '#F87171' },
    { label: 'Repeat Users', value: '12%', count: '785', color: '#FB923C' },
  ],
  locations: [
    { name: 'Brampton', value: '28%', color: '#A78BFA' },
    { name: 'Ontario', value: '22%', color: '#34D399' },
    { name: 'Mississauga', value: '18%', color: '#F87171' },
    { name: 'Bolton', value: '14%', color: '#FBBF24' },
    { name: 'Other', value: '18%', color: '#6B7280' },
  ],
};

export const USERS_FIXTURE: User[] = [
  { id: 'MIEDR1001', name: 'John Doe', email: 'johndoe123@gmail.com', phone: '+1 416 555 0199', device: 'Android', wallet: '$200', lastAppOpen: '2sec ago', status: 'Active' },
  { id: 'MIEDR1001', name: 'John Doe', email: 'johndoe123@gmail.com', phone: '+1 416 555 0199', device: 'Apple', wallet: '$200', lastAppOpen: '10min ago', status: 'In-active' },
  { id: 'MIEDR1001', name: 'John Doe', email: 'johndoe123@gmail.com', phone: '+1 416 555 0199', device: 'Android', wallet: '$200', lastAppOpen: '5h ago', status: 'Suspended' },
  { id: 'MIEDR1001', name: 'John Doe', email: 'johndoe123@gmail.com', phone: '+1 416 555 0199', device: 'Apple', wallet: '$200', lastAppOpen: '1d ago', status: 'Blocked' },
  { id: 'MIEDR1001', name: 'John Doe', email: 'johndoe123@gmail.com', phone: '+1 416 555 0199', device: 'Android', wallet: '$200', lastAppOpen: '4d ago', status: 'Active' },
  { id: 'MIEDR1001', name: 'John Doe', email: 'johndoe123@gmail.com', phone: '+1 416 555 0199', device: 'Android', wallet: '$200', lastAppOpen: '1w ago', status: 'Active' },
  { id: 'MIEDR1001', name: 'John Doe', email: 'johndoe123@gmail.com', phone: '+1 416 555 0199', device: 'Apple', wallet: '$200', lastAppOpen: '3w ago', status: 'In-active' },
  { id: 'MIEDR1001', name: 'John Doe', email: 'johndoe123@gmail.com', phone: '+1 416 555 0199', device: 'Android', wallet: '$200', lastAppOpen: '1m ago', status: 'Suspended' },
  { id: 'MIEDR1001', name: 'John Doe', email: 'johndoe123@gmail.com', phone: '+1 416 555 0199', device: 'Apple', wallet: '$200', lastAppOpen: '2m ago', status: 'Blocked' },
];