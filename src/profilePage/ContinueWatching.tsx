import React from 'react';
import { Link } from 'react-router-dom';
import './ContinueWatching.css';
import { ProfileType } from './profileTypes';

interface ContinueWatchingProps {
  profile: ProfileType;
}

interface ContinueWatchingItem {
  title: string;
  imgSrc: string;
  link: string;
}

const continueWatchingConfig: Record<ProfileType, ContinueWatchingItem[]> = {
  'our-story': [
    {
      title: 'Our Soundtrack',
      imgSrc: 'https://picsum.photos/id/1025/300/200',
      link: '/music',
    },
    {
      title: 'Letters & Stories',
      imgSrc: 'https://picsum.photos/id/1027/300/200',
      link: '/blogs',
    },
    {
      title: 'Important Milestones',
      imgSrc: 'https://picsum.photos/id/1028/300/200',
      link: '/certifications',
    },
    {
      title: 'Final Surprise',
      imgSrc: 'https://picsum.photos/id/1029/300/200',
      link: '/contact-me',
    },
  ],

  'our-memories': [
    {
      title: 'Our Soundtrack',
      imgSrc: 'https://picsum.photos/id/1025/300/200',
      link: '/music',
    },
    {
      title: 'Letters & Stories',
      imgSrc: 'https://picsum.photos/id/1027/300/200',
      link: '/blogs',
    },
    {
      title: 'Important Milestones',
      imgSrc: 'https://picsum.photos/id/1028/300/200',
      link: '/certifications',
    },
    {
      title: 'Final Surprise',
      imgSrc: 'https://picsum.photos/id/1029/300/200',
      link: '/contact-me',
    },
  ],

  'why-i-love-you': [
    {
      title: 'Letters & Stories',
      imgSrc: 'https://picsum.photos/id/1027/300/200',
      link: '/blogs',
    },
    {
      title: 'Final Surprise',
      imgSrc: 'https://picsum.photos/id/1029/300/200',
      link: '/contact-me',
    },
  ],

  'birthday-special': [
    {
      title: 'Our Soundtrack',
      imgSrc: 'https://picsum.photos/id/1025/300/200',
      link: '/music',
    },
    {
      title: 'Letters & Stories',
      imgSrc: 'https://picsum.photos/id/1027/300/200',
      link: '/blogs',
    },
    {
      title: 'Important Milestones',
      imgSrc: 'https://picsum.photos/id/1028/300/200',
      link: '/certifications',
    },
    {
      title: 'Final Surprise',
      imgSrc: 'https://images.unsplash.com/photo-1513151233558-d860c5398176',
      link: '/contact-me',
    },
  ],
};

const ContinueWatching: React.FC<ContinueWatchingProps> = ({ profile }) => {
  const continueWatching = continueWatchingConfig[profile];

  return (
    <div className="continue-watching-row">
      <h2 className="row-title">Continue Watching</h2>

      <div className="card-row">
        {continueWatching.map((pick, index) => (
          <Link to={pick.link} key={index} className="pick-card">
            <img
              src={pick.imgSrc}
              alt={pick.title}
              className="pick-image"
            />

            <div className="overlay">
              <div className="pick-label">{pick.title}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ContinueWatching;