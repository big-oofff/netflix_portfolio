import React from 'react';
import './Music.css';

import {
  ourSoundtrack,
  SoundtrackSong,
} from '../data/ourSoundtrack';

const Music: React.FC = () => {
  const songs: SoundtrackSong[] = ourSoundtrack;

  return (
    <main className="music-page">
      <section className="music-header">
        <p className="music-kicker">
          Our Soundtrack
        </p>

        <h1>The Songs That Feel Like Us</h1>

        <p className="music-intro">
          Some songs hold memories. Others feel like moments we have not lived
          yet. These are a few that belong to our story.
        </p>
      </section>

      <section className="genre-section">
        <h2>For Every Chapter</h2>

        <div className="genres">
          {[
            'The Beginning',
            'Our Adventures',
            'Quiet Moments',
            'Your Birthday',
          ].map((chapter, index) => (
            <div
              key={chapter}
              className="genre-card"
              style={{
                animationDelay: `${index * 0.15}s`,
              }}
            >
              <p>{chapter}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="albums-section">
        <h2>Songs Worth Replaying</h2>

        <div className="albums">
          {songs.map((song, index) => (
            <article
              key={song.id}
              className="album-card"
              style={{
                animationDelay: `${index * 0.18}s`,
              }}
            >
              <img
                src={song.cover}
                alt={`${song.title} cover`}
                className="album-image"
              />

              <div className="album-details">
                <p className="song-number">
                  Track {String(index + 1).padStart(2, '0')}
                </p>

                <h3>{song.title}</h3>

                <p className="song-artist">
                  by {song.artist}
                </p>

                <p className="song-meaning">
                  {song.meaning}
                </p>

                {song.audio && (
                  <audio
                    className="song-player"
                    controls
                    preload="none"
                  >
                    <source src={song.audio} />
                    Your browser does not support audio playback.
                  </audio>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Music;