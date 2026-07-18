export interface SoundtrackSong {
  id: number;
  title: string;
  artist: string;
  meaning: string;
  cover: string;
  audio?: string;
}

export const ourSoundtrack: SoundtrackSong[] = [
  {
    id: 1,
    title: 'Our First Song',
    artist: 'Artist Name',
    meaning:
      'This song always takes me back to the beginning of our story.',
    cover: '/images/music/placeholder.jpeg',
  },
  {
    id: 2,
    title: 'The Song That Feels Like Us',
    artist: 'Artist Name',
    meaning:
      'Something about this song reminds me of the way life feels when I am with you.',
    cover: '/images/music/placeholder.jpeg',
  },
  {
    id: 3,
    title: 'A Song for Our Adventures',
    artist: 'Artist Name',
    meaning:
      'The perfect soundtrack for all the places we have been and everywhere we still need to go.',
    cover: '/images/music/placeholder.jpeg',
  },
  {
    id: 4,
    title: 'Your Birthday Song',
    artist: 'For You',
    meaning:
      'A song chosen especially for today, because this page is really a celebration of you.',
    cover: '/images/music/placeholder.jpeg',
  },
];