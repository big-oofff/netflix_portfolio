import React from 'react';
import './Recommendations.css';

import {
  messagesAboutYou,
  MessageAboutYou,
} from '../data/messagesAboutYou';

const Recommendations: React.FC = () => {
  const messages: MessageAboutYou[] = messagesAboutYou;

  return (
    <main className="recommendations-page">
      <section className="recommendations-header">
        <p className="recommendations-kicker">
          Messages About You
        </p>

        <h1>A Few Things You Deserve to Hear</h1>

        <p className="recommendations-intro">
          A small collection of reminders about the person you are and the
          difference you make.
        </p>
      </section>

      <section className="recommendations-grid">
        {messages.map((item, index) => (
          <article
            key={item.id}
            className="recommendation-card"
            style={
              {
                '--delay': `${index * 0.12}s`,
              } as React.CSSProperties
            }
          >
            <div className="recommendation-quote">
              “
            </div>

            <p className="recommendation-message">
              {item.message}
            </p>

            <div className="recommendation-author">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.from}
                  className="recommendation-avatar"
                />
              )}

              <div>
                <h2>{item.from}</h2>
                <p>{item.relationship}</p>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default Recommendations;