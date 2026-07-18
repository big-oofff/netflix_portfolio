import React, { useState } from 'react';
import './Blogs.css';

import {
  birthdayLetters,
  BirthdayLetter,
} from '../data/birthdayLetters';

const Blogs: React.FC = () => {
  const letters: BirthdayLetter[] = birthdayLetters;
  const [selectedLetter, setSelectedLetter] =
    useState<BirthdayLetter | null>(null);

  return (
    <main className="letters-page">
      <section className="letters-header">
        <p className="letters-kicker">Birthday Letters</p>

        <h1>A Few Words Just for You</h1>

        <p className="letters-intro">
          Some things deserve more than a card. These letters are here whenever
          you need a reminder of how loved you are.
        </p>
      </section>

      <section className="letters-grid">
        {letters.map((letter, index) => (
          <article
            key={letter.id}
            className="letter-card"
            style={
              {
                '--delay': `${index * 0.12}s`,
              } as React.CSSProperties
            }
          >
            <p className="letter-date">{letter.date}</p>

            <h2>{letter.title}</h2>

            <p className="letter-preview">
              {letter.preview}
            </p>

            <button
              type="button"
              className="letter-button"
              onClick={() => setSelectedLetter(letter)}
            >
              Read Letter
            </button>
          </article>
        ))}
      </section>

      {selectedLetter && (
        <div
          className="letter-modal-backdrop"
          role="presentation"
          onClick={() => setSelectedLetter(null)}
        >
          <section
            className="letter-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="selected-letter-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="letter-close-button"
              aria-label="Close letter"
              onClick={() => setSelectedLetter(null)}
            >
              ×
            </button>

            <p className="letter-modal-date">
              {selectedLetter.date}
            </p>

            <h2 id="selected-letter-title">
              {selectedLetter.title}
            </h2>

            <div className="letter-body">
              {selectedLetter.body.map((paragraph, index) => (
                <p key={`${selectedLetter.id}-${index}`}>
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="letter-signature">
              {selectedLetter.signature}
            </p>
          </section>
        </div>
      )}
    </main>
  );
};

export default Blogs;