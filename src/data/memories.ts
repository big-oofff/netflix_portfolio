export interface MemoryItem {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
  tags: string[];
}

export const memories: MemoryItem[] = [
  {
    id: 1,
    title: 'Our First Date',
    date: 'Month Year',
    location: 'First-date location',
    description:
      'One of the first moments that made me hope our story would keep going.',
    image: '/images/memories/placeholder.jpeg',
    tags: ['Firsts', 'Favorite', 'Us'],
  },
  {
    id: 2,
    title: 'Our First Trip',
    date: 'Month Year',
    location: 'Trip destination',
    description:
      'The first adventure that showed me how much better every place feels with you.',
    image: '/images/memories/placeholder.jpeg',
    tags: ['Travel', 'Adventure', 'Favorite'],
  },
  {
    id: 3,
    title: 'A Perfect Ordinary Day',
    date: 'Month Year',
    location: 'Home',
    description:
      'Nothing extraordinary happened, but being with you made the day unforgettable.',
    image: '/images/memories/placeholder.jpeg',
    tags: ['Everyday', 'Comfort', 'Us'],
  },
];