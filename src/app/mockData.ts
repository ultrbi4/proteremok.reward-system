import { Award, AwardType, ReceivedAward, User } from './types';

// Current user
export const currentUser: User = {
  id: 'user1',
  name: 'Иван Петров',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
};

// All users in system
export const allUsers: User[] = [
  currentUser,
  {
    id: 'user2',
    name: 'Мария Сидорова',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
  },
  {
    id: 'user3',
    name: 'Алексей Иванов',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
  },
  {
    id: 'user4',
    name: 'Елена Смирнова',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
  },
  {
    id: 'user5',
    name: 'Дмитрий Козлов',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  }
];

// All awards
export const allAwards: Award[] = [
  {
    id: 'award1',
    name: 'Звезда команды',
    image: 'https://images.unsplash.com/photo-1530819568329-97653eafbbfa?w=300&h=300&fit=crop',
    description: 'Награда за отличную командную работу и помощь коллегам',
    points: 100,
    recipientLimit: 10,
    emitterLimit: 5,
    type: AwardType.MANUAL,
    participants: ['user1', 'user2', 'user3', 'user4', 'user5']
  },
  {
    id: 'award2',
    name: 'Инноватор',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&h=300&fit=crop',
    description: 'За внедрение инновационных решений и идей',
    points: 150,
    recipientLimit: 5,
    emitterLimit: 3,
    type: AwardType.MANUAL,
    participants: ['user1', 'user2']
  },
  {
    id: 'award3',
    name: 'Мастер продаж',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=300&fit=crop',
    description: 'Автоматически выдается при достижении плана продаж на 120%',
    points: 200,
    recipientLimit: 100,
    emitterLimit: 0,
    type: AwardType.EVENT,
    participants: ['user1', 'user2', 'user3', 'user4', 'user5']
  },
  {
    id: 'award4',
    name: 'Лидер месяца',
    image: 'https://images.unsplash.com/photo-1529432337323-223e988a90fb?w=300&h=300&fit=crop',
    description: 'Выдается лучшему сотруднику месяца по итогам голосования',
    points: 300,
    recipientLimit: 12,
    emitterLimit: 0,
    type: AwardType.EVENT,
    participants: ['user1', 'user2', 'user3', 'user4', 'user5']
  },
  {
    id: 'award5',
    name: 'Наставник',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300&h=300&fit=crop',
    description: 'За успешное обучение и менторство коллег',
    points: 120,
    recipientLimit: 10,
    emitterLimit: 2,
    type: AwardType.MANUAL,
    participants: ['user1', 'user2', 'user3']
  },
  {
    id: 'award6',
    name: 'Первый курс',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&h=300&fit=crop',
    description: 'Автоматически выдается за прохождение первого обучающего курса',
    points: 50,
    recipientLimit: 1,
    emitterLimit: 0,
    type: AwardType.EVENT,
    participants: ['user1', 'user2', 'user3', 'user4', 'user5']
  },
  {
    id: 'award7',
    name: 'Спасибо',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=300&h=300&fit=crop',
    description: 'Простая благодарность коллеге',
    points: 10,
    recipientLimit: 100,
    emitterLimit: 20,
    type: AwardType.MANUAL,
    participants: ['user1', 'user2', 'user3', 'user4', 'user5']
  },
  {
    id: 'award8',
    name: 'Профессионал',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300&h=300&fit=crop',
    description: 'Выдается за достижение профессионального уровня',
    points: 500,
    recipientLimit: 1,
    emitterLimit: 0,
    type: AwardType.EVENT,
    participants: ['user1', 'user2', 'user3', 'user4', 'user5']
  }
];

// Awards received by current user
export const receivedAwards: ReceivedAward[] = [
  {
    id: 'rec1',
    award: allAwards[0], // Звезда команды
    receivedAt: new Date('2026-02-20'),
    givenBy: allUsers[1],
    comment: 'Спасибо за помощь с проектом! Отличная работа!'
  },
  {
    id: 'rec2',
    award: allAwards[6], // Спасибо
    receivedAt: new Date('2026-02-18'),
    givenBy: allUsers[2],
    comment: 'Благодарю за быструю помощь'
  },
  {
    id: 'rec3',
    award: allAwards[5], // Первый курс
    receivedAt: new Date('2026-02-15'),
    eventReason: 'За прохождение курса "Основы работы с системой"'
  },
  {
    id: 'rec4',
    award: allAwards[4], // Наставник
    receivedAt: new Date('2026-02-10'),
    givenBy: allUsers[3],
    comment: 'Отличное объяснение сложных тем!'
  },
  {
    id: 'rec5',
    award: allAwards[2], // Мастер продаж
    receivedAt: new Date('2026-01-28'),
    eventReason: 'Достигнут план продаж на 125% в январе 2026'
  }
];

// Awards current user can give (manual + has emitter limit left)
export const canGiveAwards = allAwards.filter(
  award => 
    award.type === AwardType.MANUAL && 
    award.participants.includes(currentUser.id) &&
    award.emitterLimit > 0
);

// Awards user can potentially receive (event-based)
export const canReceiveAwards = allAwards.filter(
  award => 
    award.type === AwardType.EVENT && 
    award.participants.includes(currentUser.id)
);

// Track how many times user has given each award (for demo purposes)
export const giveCount: Record<string, number> = {
  'award1': 2,
  'award2': 1,
  'award5': 0,
  'award7': 5
};
