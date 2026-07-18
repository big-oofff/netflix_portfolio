export interface MessageAboutYou {
  id: number;
  from: string;
  relationship: string;
  message: string;
  image?: string;
}

export const messagesAboutYou: MessageAboutYou[] = [
  {
    id: 1,
    from: 'Me',
    relationship: 'Your favorite person',
    message:
      'You make life feel lighter, warmer, and more meaningful just by being in it.',
  },
  {
    id: 2,
    from: 'Someone Who Knows You Well',
    relationship: 'A person lucky enough to know you',
    message:
      'You have a way of making people feel seen, supported, and genuinely cared for.',
  },
  {
    id: 3,
    from: 'Your Future Self',
    relationship: 'A message from the years ahead',
    message:
      'Keep becoming the person you are proud to be. You are doing better than you realize.',
  },
  {
    id: 4,
    from: 'The People Who Love You',
    relationship: 'Your biggest supporters',
    message:
      'You are loved not only for what you do, but for the kindness and warmth you bring everywhere.',
  },
];