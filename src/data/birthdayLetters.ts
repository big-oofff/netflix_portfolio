export interface BirthdayLetter {
  id: number;
  title: string;
  date: string;
  preview: string;
  body: string[];
  signature: string;
}

export const birthdayLetters: BirthdayLetter[] = [
  {
    id: 1,
    title: 'For Your Birthday',
    date: 'Today',
    preview:
      'A small letter for the person who makes ordinary days feel special.',
    body: [
      'Happy birthday to one of the most important people in my life.',
      'I hope today reminds you how loved, appreciated, and special you are.',
      'You deserve a year filled with happiness, growth, adventure, and all the little moments that make life beautiful.',
    ],
    signature: 'With all my love',
  },
  {
    id: 2,
    title: 'What I Hope You Remember',
    date: 'Whenever you need this',
    preview:
      'A reminder for the days when you forget how much you mean to the people around you.',
    body: [
      'You do not have to be perfect to be loved.',
      'You do not have to accomplish everything at once to be doing enough.',
      'The person you already are is worth celebrating.',
    ],
    signature: 'Always cheering for you',
  },
  {
    id: 3,
    title: 'For the Year Ahead',
    date: 'The next chapter',
    preview:
      'A few wishes for the adventures, challenges, and memories still waiting for you.',
    body: [
      'I hope this year brings you more confidence in yourself.',
      'I hope you take chances on the things that excite you.',
      'Most of all, I hope we create many more memories together.',
    ],
    signature: 'Here for every chapter',
  },
];