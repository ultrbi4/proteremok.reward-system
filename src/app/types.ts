export enum AwardType {
  MANUAL = 'manual',
  EVENT = 'event',
  MIXED = 'mixed'
}

export interface Award {
  id: string;
  name: string;
  image: string;
  description: string;
  points: number;
  recipientLimit: number;
  emitterLimit: number;
  type: AwardType;
  participants: string[]; // user IDs who have access
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
}

export interface ReceivedAward {
  id: string;
  award: Award;
  receivedAt: Date;
  givenBy?: User; // for manual awards
  comment?: string; // for manual awards
  eventReason?: string; // for event awards
}

export interface GiveAwardRecord {
  awardId: string;
  recipientId: string;
  giverId: string;
  givenAt: Date;
}
