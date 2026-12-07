import { TimeCapsuleData } from '../types';

export const mockTimeCapsules: TimeCapsuleData[] = [
  {
    _id: '1',
    description: 'My first time capsule memory from our trip to the mountains',
    caption: 'Mountain Adventures 2024',
    files: [{ fileType: 'image', fileData: '/images/mountain.jpg' }],
    userId: 'mock-user',
    groupId: '',
    endTime: '2024-12-31T23:59:59',
    createdAt: '2024-03-20T10:00:00'
  },
  {
    _id: '2',
    description: 'Special video from the concert night',
    caption: 'Summer Concert 2024',
    files: [{ fileType: 'video', fileData: '/videos/concert.mp4' }],
    userId: 'mock-user',
    groupId: '',
    endTime: '2024-06-30T23:59:59',
    createdAt: '2024-03-19T15:30:00'
  }
]; 