export interface RelationshipTimelineItem {
  id: number;
  date: string;
  title: string;
  location: string;
  description: string;
}

export const relationshipTimeline: RelationshipTimelineItem[] = [
  {
    id: 1,
    date: 'Month Year',
    title: 'The First Hello',
    location: 'Where we first met',
    description:
      'I did not know it at the time, but this ordinary moment would become the beginning of my favorite story.',
  },
  {
    id: 2,
    date: 'Month Year',
    title: 'Our First Date',
    location: 'First-date location',
    description:
      'I remember feeling nervous and excited, and already hoping the day would last a little longer.',
  },
  {
    id: 3,
    date: 'Month Year',
    title: 'Our First Adventure',
    location: 'Trip destination',
    description:
      'The first of many adventures where the best part was experiencing everything together.',
  },
  {
    id: 4,
    date: 'Month Year',
    title: 'The Day I Knew',
    location: 'A meaningful place',
    description:
      'One of the moments when I realized that our story had become something I wanted to keep choosing.',
  },
  {
    id: 5,
    date: 'Today',
    title: 'Your Birthday',
    location: 'The story continues',
    description:
      'A celebration of you, everything we have shared, and every chapter still waiting for us.',
  },
];