import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TopPicksRow.css';

import { ProfileType } from './profileTypes';

import timeline from '../images/timeline.png';
import milestones from '../images/milestones.jpeg';
import memory from '../images/memory.jpeg';
import musicImage from '../images/musicImage.jpeg';

interface TopPicksRowProps {
  profile: ProfileType;
}

interface TopPick {
  title: string;
  imgSrc: string;
  route: string;
}

const topPicksConfig: Record<ProfileType, TopPick[]> = {
  'our-story': [
    {
      title: 'Our Timeline',
      imgSrc: timeline,
      route: '/work-experience',
    },
    {
      title: 'Important Milestones',
      imgSrc: milestones,
      route: '/certifications',
    },
  ],

  'our-memories': [
    {
      title: 'Memory Gallery',
      imgSrc: memory,
      route: '/projects',
    },
    {
      title: 'Places We Visited',
      imgSrc: milestones,
      route: '/places-visited',
    },
  ],

  'why-i-love-you': [
    {
      title: 'Reasons I Love You',
      imgSrc: memory,
      route: '/skills',
    },
    {
      title: 'Messages About You',
      imgSrc: timeline,
      route: '/recommendations',
    },
  ],

  'birthday-special': [
    {
      title: 'Our Soundtrack',
      imgSrc: musicImage,
      route: '/music',
    },
    {
      title: 'Birthday Letters',
      imgSrc: milestones,
      route: '/blogs',
    },
  ],
};

const TopPicksRow: React.FC<TopPicksRowProps> = ({ profile }) => {
  const navigate = useNavigate();

  const topPicks = topPicksConfig[profile];

  return (
    <section className="top-picks-row">
      <h2 className="top-picks-title">Top Picks for You</h2>

      <div className="top-picks-container">
        {topPicks.map((pick, index) => (
          <button
            key={pick.route}
            type="button"
            className="pick-card"
            onClick={() => navigate(pick.route)}
            style={{
              animationDelay: `${index * 0.2}s`,
            }}
          >
            <img
              src={pick.imgSrc}
              alt={pick.title}
              className="pick-image"
            />

            <div className="overlay">
              <div className="pick-label">{pick.title}</div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default TopPicksRow;