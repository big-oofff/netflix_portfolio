import React from 'react';
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

import { FaHeart, FaStar } from 'react-icons/fa';
import { MdPlace } from 'react-icons/md';

import './WorkExperience.css';

import {
  relationshipTimeline,
  RelationshipTimelineItem,
} from '../data/relationshipTimeline';

const WorkExperience: React.FC = () => {
  const timeLineData: RelationshipTimelineItem[] = relationshipTimeline;

  return (
    <>
      <div className="timeline-container">
        <h2 className="timeline-title">Our Timeline</h2>

        <p className="timeline-subtitle">
          Every story has chapters. These are some of my favorite ones with
          you.
        </p>
      </div>

      <VerticalTimeline>
        {timeLineData.map((item, index) => {
          const isFirstItem = index === 0;
          const isLastItem = index === timeLineData.length - 1;

          return (
            <VerticalTimelineElement
              key={item.id}
              className="vertical-timeline-element--relationship"
              contentStyle={{
                background: isFirstItem
                  ? 'rgb(181, 53, 87)'
                  : 'rgb(246, 236, 239)',
                color: isFirstItem ? '#ffffff' : '#111111',
              }}
              contentArrowStyle={{
                borderRight: isFirstItem
                  ? '7px solid rgb(181, 53, 87)'
                  : '7px solid rgb(246, 236, 239)',
              }}
              date={item.date}
              iconStyle={{
                background: isLastItem
                  ? 'rgb(16, 204, 82)'
                  : 'rgb(214, 93, 126)',
                color: '#ffffff',
              }}
              icon={isLastItem ? <FaStar /> : <FaHeart />}
            >
              <div>
                <h3 className="vertical-timeline-element-title">
                  {item.title}
                </h3>

                <h4 className="vertical-timeline-element-subtitle">
                  <MdPlace
                    style={{
                      marginRight: '6px',
                      verticalAlign: 'middle',
                    }}
                  />
                  {item.location}
                </h4>

                <p>{item.description}</p>
              </div>
            </VerticalTimelineElement>
          );
        })}

        <VerticalTimelineElement
          iconStyle={{
            background: 'rgb(16, 204, 82)',
            color: '#ffffff',
          }}
          icon={<FaStar />}
        />
      </VerticalTimeline>
    </>
  );
};

export default WorkExperience;