import React from 'react';
import { useLocation, useParams } from 'react-router-dom';
import './ProfilePage.css';

import ProfileBanner from './ProfileBanner';
import TopPicksRow from './TopPicksRow';
import ContinueWatching from './ContinueWatching';
import { ProfileType } from './profileTypes';

const validProfiles: ProfileType[] = [
  'our-story',
  'our-memories',
  'why-i-love-you',
  'birthday-special',
];

interface ProfileLocationState {
  backgroundGif?: string;
  profileImage?: string;
  displayName?: string;
}

const ProfilePage: React.FC = () => {
  const location = useLocation();

  const { profileName } = useParams<{
    profileName: string;
  }>();

  const state = location.state as ProfileLocationState | null;

  const backgroundGif =
    state?.backgroundGif ||
    'https://media.giphy.com/media/xT9IgzoKnwFNmISR8I/giphy.gif';

  const profile: ProfileType =
    profileName &&
    validProfiles.includes(profileName as ProfileType)
      ? (profileName as ProfileType)
      : 'our-story';

  return (
    <>
      <div
        className="profile-page"
        style={{
          backgroundImage: `url("${backgroundGif}")`,
        }}
      >
        <ProfileBanner profile={profile} />
      </div>

      <TopPicksRow profile={profile} />
      <ContinueWatching profile={profile} />
    </>
  );
};

export default ProfilePage;