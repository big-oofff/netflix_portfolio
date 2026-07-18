import React from 'react';
import './PlacesVisited.css';

import {
  places,
  PlaceItem,
} from '../data/places';

const PlacesVisited: React.FC = () => {
  const placeData: PlaceItem[] = places;

  return (
    <main className="places-page">
      <section className="places-hero">
        <p className="places-kicker">
          Places That Became Ours
        </p>

        <h1>Places Worth Remembering</h1>

        <p className="places-intro">
          Some places matter because of what happened there.
          Others matter simply because I was there with you.
        </p>
      </section>

      <section className="places-grid">
        {placeData.map((place, index) => (
          <article
            key={place.id}
            className="place-card"
            style={
              {
                '--delay': `${index * 0.1}s`,
              } as React.CSSProperties
            }
          >
            <div className="place-image-wrapper">
              <img
                src={place.image}
                alt={place.name}
                className="place-image"
              />

              <div className="place-image-overlay" />

              <span className={`place-category place-category--${place.category}`}>
                {place.category}
              </span>
            </div>

            <div className="place-details">
              <p className="place-date">
                {place.date}
              </p>

              <h2>{place.name}</h2>

              <p className="place-description">
                {place.description}
              </p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default PlacesVisited;