export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'mentor';
  isPremium: boolean; // Mentors need premium subscription for unlimited access; students are free.
  isVerified: boolean; // Verification badge for trusted mentors
  avatarColor: string;
  originCountry: string;
  targetCountry: string;
  bio: string;
  badgeCode?: string; // Character-based verified token
}

export type PostType = 'housing' | 'tutoring' | 'meetup' | 'moving_help';

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userRole: 'student' | 'mentor';
  userVerified: boolean;
  type: PostType;
  title: string;
  content: string;
  location: string;
  price?: number; // Rent rate, hourly fee, or cost if appropriate
  depositAmount?: number; // Escrow deposit sandbox field
  assistanceType?: string; // For students transferring and needing assistance with moving
  assistanceRequired?: string[];
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  content: string;
  timestamp: string;
  cipherGrid: string[]; // Represent secure proprietary character-based cipher block
  secureHash: string; // The SHA-style character proof
}

export interface FactualDataset {
  name: string;
  provider: string;
  urlDescription: string;
  type: string;
  description: string;
}

export interface IntentMatch {
  analyzedIntent: string;
  category: PostType | 'general';
  targetLocation: string;
  symbolicCode: string;
  characterMatrix: string[];
  factualDatasets: FactualDataset[];
  smartRecommendations: string[];
}
