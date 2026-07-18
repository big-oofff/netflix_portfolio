import React, { useState } from 'react';
import './ContactMe.css';

const ContactMe: React.FC = () => {
  const [revealed, setRevealed] = useState(false);

  return (
    <main className="surprise-page">
      <section className="surprise-card">
        <p className="surprise-kicker">
          One Last Thing
        </p>

        <h1>
          I Saved Something Special for the End
        </h1>

        <p className="surprise-intro">
          This whole website is only a small way of showing you how much you
          mean to me.
        </p>

        {!revealed ? (
          <button
            type="button"
            className="surprise-button"
            onClick={() => setRevealed(true)}
          >
            Open Your Surprise
          </button>
        ) : (
          <div className="surprise-reveal">
            <div className="surprise-heart" aria-hidden="true">
              ❤️
            </div>

            <h2>Happy Birthday!</h2>

            <p>
              I hope this year brings you happiness, confidence, adventure,
              and everything you have been wishing for.
            </p>

            <p>
              Thank you for every memory we have already made and every one
              still waiting for us.
            </p>

            <p className="surprise-signature">
              I love you.
            </p>
          </div>
        )}
      </section>
    </main>
  );
};

export default ContactMe;