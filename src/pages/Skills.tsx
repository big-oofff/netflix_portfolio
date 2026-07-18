import React from 'react';
import './Skills.css';

import {
  reasonsILoveYou,
  LoveReason,
} from '../data/reasonsILoveYou';

const Skills: React.FC = () => {
  const reasons: LoveReason[] = reasonsILoveYou;

  return (
    <main className="skills-container">
      <section className="skills-header">
        <p className="skills-kicker">Why I Love You</p>

        <h1 className="skills-title">
          Some of the Many Reasons
        </h1>

        <p className="skills-intro">
          There are more reasons than I could ever fit on one page, but these
          are some of the things that make you so special to me.
        </p>
      </section>

      <section className="skill-category">
        <h2 className="category-title">
          Everything That Makes You, You
        </h2>

        <div className="skills-grid">
          {reasons.map((reason, index) => (
            <article
              key={reason.id}
              className="skill-card"
              style={
                {
                  '--delay': `${index * 0.1}s`,
                } as React.CSSProperties
              }
            >
              <div className="icon" aria-hidden="true">
                {reason.icon}
              </div>

              <h3 className="skill-name">
                {reason.title}
              </h3>

              <p className="skill-description">
                {reason.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Skills;