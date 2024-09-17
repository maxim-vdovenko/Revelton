import React from 'react';
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';

const StepCompleted = ({stepBar, ...props}) => {
  return (
    <>
      <Header
        classPrefix={'header--narrow'} 
        language={props.language}
        setLanguage={props.setLanguage}
      />

      <section className="step">
        <div className="container">

          <div className="step__container">

            <div className="step__checkIcon" />

            <div className="titleBlock">
              <h2>Check-in completed</h2>
              <p>All checked in and ready to go! Your stay awaits</p>
            </div>

            <div className="step__info">
              <h3>What's next</h3>
              <p>Access your personalized Guest portal to discover all the details about your apartment, including its location, access instructions, Wi-Fi password, and additional amenities</p>
            </div>

            <div className="step__button step__button--narrow">
              <NavLink className="button" to="/">Enter Guest Portal</NavLink>
            </div>
            
          </div>

        </div>
      </section>

    </>
  );
}

export default StepCompleted;