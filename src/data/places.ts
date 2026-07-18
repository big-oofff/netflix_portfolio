export interface PlaceItem {
  id: number;
  name: string;
  date: string;
  description: string;
  image: string;
  category: 'beginning' | 'favorite' | 'trip' | 'future';
}

export const places: PlaceItem[] = [
  {
    id: 1,
    name: 'Where We First Met',
    date: 'Month Year',
    description:
      'An ordinary place that became important because it was where our story began.',
    image: '/images/places/placeholder.jpeg',
    category: 'beginning',
  },
  {
    id: 2,
    name: 'Our First-Date Spot',
    date: 'Month Year',
    description:
      'The place where I started hoping there would be many more days like this.',
    image: '/images/places/placeholder.jpeg',
    category: 'favorite',
  },
  {
    id: 3,
    name: 'Our Favorite Trip',
    date: 'Month Year',
    description:
      'A place I remember not only for where we went, but for how happy I was to be there with you.',
    image: '/images/places/placeholder.jpeg',
    category: 'trip',
  },
  {
    id: 4,
    name: 'Somewhere We Still Need to Go',
    date: 'Coming Soon',
    description:
      'A future destination waiting for the next season of our story.',
    image: '/images/places/placeholder.jpeg',
    category: 'future',
  },
];