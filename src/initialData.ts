import { User, Post, Message } from './types';

export const initialUsers: User[] = [
  {
    id: 'user-stu-1',
    name: 'Yuki Takahashi',
    email: 'yuki.takahashi@u-tokyo.edu',
    role: 'student',
    isPremium: false, // Students are always free
    isVerified: false,
    originCountry: 'Japan',
    targetCountry: 'United States',
    avatarColor: 'bg-rose-500',
    bio: 'Transferring to UC Berkeley next semester. Seeking a cozy housemate or study buddy!'
  },
  {
    id: 'user-stu-2',
    name: 'Mateo Silva',
    email: 'mateo.silva@usp.br',
    role: 'student',
    isPremium: false,
    isVerified: false,
    originCountry: 'Brazil',
    targetCountry: 'Germany',
    avatarColor: 'bg-emerald-500',
    bio: 'Relocating to Frankfurt for my Master in Finance. Excited to learn German and connect.'
  },
  {
    id: 'user-men-1',
    name: 'Dr. Evelyn Carter',
    email: 'e.carter@university-guide.org',
    role: 'mentor',
    isPremium: true, // Paid subscription active
    isVerified: true, // Verified badge built
    originCountry: 'United Kingdom',
    targetCountry: 'United States',
    avatarColor: 'bg-violet-600',
    bio: 'Academic advisor and language coach helper. Verified to assist international transfers.',
    badgeCode: '✦-MNT-98X2'
  },
  {
    id: 'user-men-2',
    name: 'Hans Müller',
    email: 'hans.mueller@bayern-academy.com',
    role: 'mentor',
    isPremium: false, // Unpaid mentor - needs subscription to unlock direct student contacts!
    isVerified: false,
    originCountry: 'Germany',
    targetCountry: 'Germany',
    avatarColor: 'bg-amber-500',
    bio: 'Local Frankfurt guide offering neighborhood guidance & language tutoring assistance.'
  },
  {
    id: 'user-stu-3',
    name: 'Anjali Sharma',
    email: 'anjali.s@iitd.ac.in',
    role: 'student',
    isPremium: false,
    isVerified: false,
    originCountry: 'India',
    targetCountry: 'Canada',
    avatarColor: 'bg-sky-500',
    bio: 'Computer Science student moving to Waterloo. Looking for rental housing and transportation buddies.'
  }
];

export const initialPosts: Post[] = [
  {
    id: 'post-1',
    userId: 'user-stu-1',
    userName: 'Yuki Takahashi',
    userRole: 'student',
    userVerified: false,
    type: 'housing',
    title: 'Seeking Single Room near UC Berkeley Campus',
    content: 'Hi! I am Yuki from Tokyo. I am looking for a quiet room starting August. Prefers housemates who like clean common spaces and evening cooking. My budget is around $950/month. Ready to make a holding deposit via secure escrow!',
    location: 'Berkeley, California, US',
    price: 950,
    depositAmount: 400,
    createdAt: '2026-05-28T14:30:00Z'
  },
  {
    id: 'post-2',
    userId: 'user-men-1',
    userName: 'Dr. Evelyn Carter',
    userRole: 'mentor',
    userVerified: true,
    type: 'tutoring',
    title: 'Free Intro: Academic Writing & University Integration Prep',
    content: 'Offering localized academic orientation and citation tutoring sessions. Helping students transition to US higher education writing standards seamlessly. First session is completely free, subsequent bookings can be protected securely.',
    location: 'San Francisco Bay Area, US',
    price: 45,
    createdAt: '2026-05-29T09:15:00Z'
  },
  {
    id: 'post-3',
    userId: 'user-stu-3',
    userName: 'Anjali Sharma',
    userRole: 'student',
    userVerified: false,
    type: 'moving_help',
    title: 'Urgent: Request flight arrival cargo hold & Airport Pick-Up assist',
    content: 'Hello! I am transferring to Waterloo, Ontario next month. I have 3 large suitcases & need assistance carrying high weight luggage and transport from Toronto Pearson Airport (YYZ). Offering secure transit deposit compensation through platform gateway.',
    location: 'Waterloo & Toronto, Canada',
    price: 120,
    depositAmount: 50,
    assistanceType: 'Airport Pickup & Luggage Assist',
    assistanceRequired: ['Heavy lifting assistance', 'Cargo transportation', 'Initial grocery support'],
    createdAt: '2026-05-30T10:00:00Z'
  },
  {
    id: 'post-4',
    userId: 'user-stu-2',
    userName: 'Mateo Silva',
    userRole: 'student',
    userVerified: false,
    type: 'meetup',
    title: 'Newcomers Coffee Meetup: Exchange Experiences',
    content: 'Let’s gather in downtown Frankfurt at Cafe Hauptwache! A casual meetup to practice German/English, share visa advice, and explore the river main bank. Ideal for and by foreign exchange students who just arrived.',
    location: 'Frankfurt, Germany',
    price: 0,
    createdAt: '2026-05-30T17:45:00Z'
  }
];

export const initialMessages: Message[] = [
  {
    id: 'msg-1',
    senderId: 'user-stu-1',
    senderName: 'Yuki Takahashi',
    receiverId: 'user-men-1',
    receiverName: 'Dr. Evelyn Carter',
    content: 'Hello Dr. Carter! I noticed your Academic Prep listing. Since I am moving soon, could we schedule an initial evaluation?',
    timestamp: '2026-05-30T18:00:00Z',
    cipherGrid: [
      '0x5E81A  ✦  0xFA2C3',
      '0x41B0D  ▲  0xE90F2',
      '0x9C99A  ■  0x87CB4'
    ],
    secureHash: 'E2E-SECURE-9A82F'
  }
];
