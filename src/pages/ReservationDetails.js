import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';
import { ModalDone } from '../components/Modals';

const ReservationDetails = ({...props}) => {
  const [PDF, setPDF] = useState(true);
  const [activeDone, setActiveDone] = useState(false);

  return (
    <>
      <Header
        language={props.language}
        setLanguage={props.setLanguage}
      />
      
      <section className="step step--topIndent">

        <div className="container">

          <div className="step__container">

            <div className="titleBlock">
              <h2>Reservation details</h2>
              <p>Everything you need to know</p>
            </div>

            <div className="reservationDetails">

              <div className="reservationDetails__block">
                <span className="reservationDetails__title">Reservation details</span>

                <ul className="reservationDetails__list">
                  <li>
                    <span>Check-in and Check-out</span>
                    <b>21.11.2024–22.11.2024, 1 night</b>
                  </li>

                  <li>
                    <span>Main Guest</span>
                    <b>John Doe</b>
                  </li>

                  <li>
                    <span>Guests</span>
                    <b>1 adult</b>
                  </li>

                  <li>
                    <span>Rate</span>
                    <b>Fully Flexible</b>
                  </li>
                </ul>
              </div>

              <div className="reservationDetails__block">
                <span className="reservationDetails__title">Property Details</span>

                <ul className="reservationDetails__list">
                  <li>
                    <span>Hotel</span>
                    <b>Revelton Studios Frantiskovy Lazne</b>
                  </li>

                  <li>
                    <span>Apartment</span>
                    <b>Studio Vogue for 3. Floor 1, Apartment 112</b>
                  </li>
                </ul>
              </div>

            </div>

            <div className="step__button">
              <NavLink className="button button--tertiary" to="/">back</NavLink>
              <button className="button" onClick={() => {
                if (!PDF) return;
                setActiveDone(true);
              }}>Download PDF</button>
            </div>

          </div>

        </div>

      </section>  

      <ModalDone
        title={'Done!'} 
        activeDone={activeDone}
        setActiveDone={setActiveDone}
      />

      <Footer />
    </>
  );
}

export default ReservationDetails;