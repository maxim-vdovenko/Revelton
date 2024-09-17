import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { SelectField } from '../components/Fields';

import Header from '../components/Header';
import Footer from '../components/Footer';


const CancelReservation = ({...props}) => {

  return (
    <>
      <Header
        language={props.language}
        setLanguage={props.setLanguage}
      />
      
      <section className="step step--topIndent">

        <div className="container">

          <div className="step__container">

            <div className="step__checkIconError" />

            <div className="titleBlock titleBlock--indent">
              <h2>We’re sorry to hear that you need to cancel your booking</h2>
              <p>This reservation was made through an Online Travel Agency, and we cannot cancel it though our system. You can cancel your trip directly in your account on the OTA.</p>
              <p>If you have questions or concerns, please contact our team in the chat.</p>
            </div>

            <div className="step__button step__button--narrowMin">
              <NavLink className="button button--tertiary" to="/">back</NavLink>
            </div>

          </div>

        </div>

      </section>  

      <Footer />
    </>
  );
}

export default CancelReservation;