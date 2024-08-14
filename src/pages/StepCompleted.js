import React from 'react';
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';

const StepCompleted = ({stepBar}) => {
  return (
    <>
      <Header />
      
      <section className="step">
        <div className="container">

          <div className="step__container">

            <div className="step__checkInCompleted" />

            <div className="step__title">
              <h2>Check-in completed</h2>
              <p>All checked in and ready to go! Your stay awaits</p>
            </div>

    

          

  

           
          

            <div className="step__button">
              <NavLink className="button" to="/">Enter Guest Portal</NavLink>
            </div>
            
          </div>

        </div>
      </section>

    </>
  );
}

export default StepCompleted;