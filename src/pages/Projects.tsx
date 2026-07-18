import React from 'react';
import './Projects.css';

import {
  memories,
  MemoryItem,
} from '../data/memories';

const Projects: React.FC = () => {
  const memoryData: MemoryItem[] = memories;

  return (
    <div className="projects-container">
      <div className="projects-header">
        <p className="projects-kicker">
          Moments Worth Replaying
        </p>

        <h1 className="projects-title">
          Memory Gallery
        </h1>

        <p className="projects-subtitle">
          A collection of the places, adventures, celebrations, and ordinary
          days that became unforgettable because we shared them.
        </p>
      </div>

      <div className="projects-grid">
        {memoryData.map((memory, index) => (
          <div
            key={memory.id}
            className="project-card"
            style={
              {
                '--delay': `${index * 0.1}s`,
              } as React.CSSProperties
            }
          >
            <img
              src={memory.image}
              alt={memory.title}
              className="project-image"
            />

            <div className="project-details">
              <p className="memory-meta">
                {memory.date}
                {memory.location
                  ? ` • ${memory.location}`
                  : ''}
              </p>

              <h3>{memory.title}</h3>

              <p>{memory.description}</p>

              <div className="tech-used">
                {memory.tags.map((tag) => (
                  <span
                    key={`${memory.id}-${tag}`}
                    className="tech-badge"
                  >
                    ♡ {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;