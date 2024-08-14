import React from 'react';
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';
import StepBar from '../components/StepBar';

const StepExtraServices = () => {
  return (
    <>
      <Header />
      
      <section className="step">
        <div className="container">

          <StepBar barPrev={50} barCurrent={75}>3</StepBar>

          <div className="step__container">

            <div className="step__title">
              <h2>Extra services</h2>
              <p>Add the final touches to your stay</p>
            </div>

    

          

  

           
          

            <div className="step__button">
              <NavLink className="button button--tertiary" to="/step-guest-details">back</NavLink>
              <NavLink className="button" to="/step-completed">next</NavLink>
            </div>
            
          </div>

        </div>
      </section>

    </>
  );
}

export default StepExtraServices;