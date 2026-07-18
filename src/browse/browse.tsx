import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileCard from '../components/ProfileCard';

import blueImage from '../images/blue.png';
import greyImage from '../images/grey.png';
import redImage from '../images/red.png';
import yellowImage from '../images/yellow.png';

import './browse.css';

interface BirthdayProfile {
  name: string;
  slug: string;
  image: string;
  backgroundGif: string;
}

const profiles: BirthdayProfile[] = [
  {
    name: 'Our Story',
    slug: 'our-story',
    image: blueImage,
    backgroundGif:
      'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTZ5eWwwbjRpdWM1amxyd3VueHhteTVzajVjeGZtZGJ1dDc4MXMyNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9dg/16u7Ifl2T4zYfQ932F/giphy.gif',
  },
  {
    name: 'Our Memories',
    slug: 'our-memories',
    image: greyImage,
    backgroundGif:
      'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExNGNidDl5emZpejY2eGFxa2I4NW0zZGNpbWRlbnBrZ3N2dWhhbzM1MyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/TFPdmm3rdzeZ0kP3zG/giphy.gif',
  },
  {
    name: 'Why I Love You',
    slug: 'why-i-love-you',
    image: redImage,
    backgroundGif:
      'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExc28yMjMyZmJ6eWtxbmNwdDV6cXk4dWZmcjFhZms2cXBjN2h5ZDJjeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/QjZXUBUr89CkiWLPjL/giphy.gif',
  },
  {
    name: 'Birthday Special',
    slug: 'birthday-special',
    image: yellowImage,
    backgroundGif:
      'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmxib24ycWo2cjlmazh0NGV5NTZ2Mzd2YWY0M2tvam9oYXBwYW1ocCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ERKMnDK6tkzJe8YVa3/giphy-downsized-large.gif',
  },
];

const Browse: React.FC = () => {
  const navigate = useNavigate();

  const handleProfileClick = (profile: BirthdayProfile) => {
    navigate(`/profile/${profile.slug}`, {
      state: {
        profileImage: profile.image,
        backgroundGif: profile.backgroundGif,
        displayName: profile.name,
      },
    });
  };

  return (
    <div className="browse-container">
      <p className="who-is-watching">
        Which part of our story should we watch?
      </p>

      <div className="profiles">
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.slug}
            name={profile.name}
            image={profile.image}
            onClick={() => handleProfileClick(profile)}
          />
        ))}
      </div>
    </div>
  );
};

export default Browse;