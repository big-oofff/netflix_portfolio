import React from 'react';
import './ProfileBanner.css';

import PlayButton from '../components/PlayButton';
import MoreInfoButton from '../components/MoreInfoButton';
import { ProfileType } from './profileTypes';

interface ProfileBannerProps {
  profile: ProfileType;
}

interface BannerContent {
  label: string;
  headline: string;
  description: string;
  primaryButtonLabel: string;
  primaryRoute: string;
}

const bannerContentByProfile: Record<ProfileType, BannerContent> = {
  'our-story': {
    label: 'A Birthday Original',
    headline: 'Our Story',
    description:
      'Rewatch the moments that brought us together and made this story my favorite one.',
    primaryButtonLabel: 'Play Timeline',
    primaryRoute: '/work-experience',
  },

  'our-memories': {
    label: 'Moments Worth Replaying',
    headline: 'Our Memories',
    description:
      'A collection of our adventures, celebrations, favorite places, and ordinary days.',
    primaryButtonLabel: 'View Memories',
    primaryRoute: '/projects',
  },

  'why-i-love-you': {
    label: "Today's Top Pick",
    headline: 'Why I Love You',
    description:
      'The qualities, habits, expressions, and little things that make you my favorite person.',
    primaryButtonLabel: 'See the Reasons',
    primaryRoute: '/skills',
  },

  'birthday-special': {
    label: 'One Special Episode',
    headline: 'Birthday Special',
    description:
      'A birthday collection featuring our soundtrack, messages, memories, and one final surprise.',
    primaryButtonLabel: 'Start the Special',
    primaryRoute: '/music',
  },
};

const ProfileBanner: React.FC<ProfileBannerProps> = ({ profile }) => {
  const content = bannerContentByProfile[profile];

  const handlePlayClick = () => {
    window.location.href = content.primaryRoute;
  };

  const handleSwitchProfileClick = () => {
    window.location.href = '/browse';
  };

  return (
    <div className="profile-banner">
      <div className="banner-content">
        <p className="banner-label">{content.label}</p>

        <h1 className="banner-headline" id="headline">
          {content.headline}
        </h1>

        <p className="banner-description">
          {content.description}
        </p>

        <div className="banner-buttons">
          <PlayButton
            onClick={handlePlayClick}
            label={content.primaryButtonLabel}
          />

          <MoreInfoButton
            onClick={handleSwitchProfileClick}
            label="Switch Profile"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileBanner;
