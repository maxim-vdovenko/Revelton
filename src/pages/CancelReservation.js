import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { SelectField } from '../components/Fields';

import Header from '../components/Header';
import Footer from '../components/Footer';


const CancelReservation = ({...props}) => {
  const options = [
    { value: 'reason0', label: 'Reason' },
    { value: 'reason1', label: 'Reason - 2' },
    { value: 'reason2', label: 'Reason - 3' }
  ];
  const [reason, setReason] = useState(null);
  
  return (
    <>
      <Header
        language={props.language}
        setLanguage={props.setLanguage}
      />
      
      <section className="step">

        <div className="container">

          <div className="step__container">

            <div className="step__checkIconError" />

            <div className="titleBlock titleBlock--indent">
              {/* 
              <h2>We’re sorry to hear that you need to cancel your booking</h2>
              <p>This reservation was made through an Online Travel Agency, and we cannot cancel it though our system. You can cancel your trip directly in your account on the OTA.</p>
              <blockquote>Please, note that according to <a href='/'>our policy</a>, you can cancel or modify your stay without fees not later than 5 days before arrival. </blockquote>
              <p>If you have questions or concerns, please contact our team in the chat.</p>
               */}

              <h2>We’re sorry to hear that you need to cancel your booking</h2>
              <p>You are canceling in advance, and according to our policy there will be no fees. Please let us know the reason for your cancellation:</p>
            
              <SelectField 
                title={'Reason'}
                required={true}
                placeholder={'Choice reason of cancel booking'}
                options={options}
                setValue={setReason}
              />

              {!reason ? 
                <p>Confirm cancellation?</p>
              :
                <p>If you have questions or concerns, please contact our team in the chat. Confirm cancellation?</p>
              }
              
            </div>

            <div className="step__button step__button--narrowMin">
              <NavLink className="button button--tertiary" to="/">back</NavLink>
              <button className={`button ${!reason ? 'button--disabled' : ''}`} disabled={reason ? false : true} onClick={() => {

                console.log('Confirm--->>> ', reason)

              }}>Confirm</button>
            </div>

          </div>

        </div>

      </section>  

      <Footer />
    </>
  );
}

export default CancelReservation;