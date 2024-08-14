import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';
import StepBar from '../components/StepBar';

const StepGuestDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [guestsDelete, setQuestsDelete] = useState([]);

  let guests = [
    {title: 'Main Guest', name: 'Name Surname'},
    {title: 'Guest 2', name: 'Name Surname'},
    {title: 'Guest 3', name: 'Name Surname'}
  ]

  let [guestData, setGuestData] = useState(guests);



  return (
    <>
      <Header />
      
      <section className="step">
        <div className="container">

          <StepBar barPrev={25} barCurrent={50}>2</StepBar>

          <div className="step__container">

            <div className="step__title">
              <h2>Guest Details</h2>
              <p>This information is collected for your safety and it is legally required by local law</p>
            </div>


            <div className="step__guest">

              {guestData.map((element, index) => {
                if (quantity > index) {
                  return (
                    <div className="step__guest-block" key={'guest-' + index}>
                  
                      <div className="step__guest-box">
                        <span className="step__guest-title">{element.title}</span>
                        <span className="step__guest-name">{element.name}</span>
                      </div>

                      <div className="step__guest-box">
                        {(index ? <div className="icon icon--delete" onClick={() => {

// const qt = guestsDelete;
// qt.push(index)
// setQuestsDelete(qt)

                        }}/> : false)}
                        <div className="icon icon--edit" />
                      </div>

                    </div> 
                  )
                } else return false;
              })}


              <div className="step__guest-add">

                <div className="step__guest-addBox">
                  <span className={`button button--quaternary ${quantity >= guestData.length ? 'button--notActive' : ''}`} onClick={() => {
                    if (quantity < guestData.length) {
                      setQuantity(quantity + 1);
                    }
                  }}>+ add guest</span>
                </div>

                <div className="step__guest-addBox">

                  <div className="peopleIcons">
                    {guestData.map((element, index) => {
                      return <div className={`peopleIcons__box ${quantity > index ? 'active' : ''}`} key={'people-' + index} />
                    })}
                  </div>

                </div>

              </div>

            </div>

    
             {console.log('guestData - ', guestsDelete)}
            
            <div className="step__order">
              <div className="step__title"><h2>Your order</h2></div>
              <div className="step__order-cont">

                <span className="step__order-title">Main Guest</span>

                <div className="step__order-contWrapper">
                  <div className="step__order-box">
                    <p>€ 10.00 x 3 night x 1 guest</p>
                    <p>€ 30.00</p>
                  </div>

                  <div className="step__order-box">
                    <p>VAT included</p>
                    <p>€ 6.3</p>
                  </div>

                  <div className="step__order-box">
                    <b>Total to pay</b>
                    <b>€ 30</b>
                  </div>

                </div>
              </div>
            </div>

  

           
          

            <div className="step__button">
              <NavLink className="button button--tertiary" to="/step-contact-information">back</NavLink>
              <NavLink className="button" to="/step-extra-services">back</NavLink>
            </div>
            
          </div>

        </div>
      </section>

    </>
  );
}

export default StepGuestDetails;