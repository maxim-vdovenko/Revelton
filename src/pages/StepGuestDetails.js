import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';
import StepBar from '../components/StepBar';
import Order from '../components/Order';

const StepGuestDetails = ({...props}) => {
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
      <Header
        classPrefix={'header--narrow'} 
        language={props.language}
        setLanguage={props.setLanguage}
      />

      <section className="step">
        <div className="container">

          <StepBar barPrev={25} barCurrent={50}>2</StepBar>

          <div className="step__container">

            <div className="titleBlock">
              <h2>Guest Details</h2>
              <p>This information is collected for your safety and it is legally required by local law</p>
            </div>

            <div className="guestBlock">

              {guestData.map((element, index) => {
                if (quantity > index) {
                  return (
                    <div className="guestBlock__container" key={'guest-' + index}>
                  
                      <div className="guestBlock__box">
                        <span className="guestBlock__title">{element.title}</span>
                        <span className="guestBlock__name">{element.name}</span>
                      </div>

                      <div className="guestBlock__box">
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


              <div className="guestBlock__add">

                <div className="guestBlock__addBox">
                  <span className={`button button--quaternary ${quantity >= guestData.length ? 'button--notActive' : ''}`} onClick={() => {
                    if (quantity < guestData.length) {
                      setQuantity(quantity + 1);
                    }
                  }}>+ add guest</span>
                </div>

                <div className="guestBlock__addBox">

                  <div className="peopleIcons">
                    {guestData.map((element, index) => {
                      return <div className={`peopleIcons__box ${quantity > index ? 'active' : ''}`} key={'people-' + index} />
                    })}
                  </div>

                </div>

              </div>

            </div>

            <Order 
              title='Your order' 
              data={[
                {
                  info: 'Main Guest',
                  title: '€ 10.00 x 3 night x 1 guest',
                  value: '€ 30.00'
                },
                {
                  title: 'VAT included',
                  value: '€ 6.3'
                },
                {
                  title: 'Total to pay',
                  value: '€ 30'
                }
              ]}
            />

            <div className="step__button">
              <NavLink className="button button--tertiary" to="/step-contact-information">back</NavLink>
              <NavLink className="button" to="/step-extra-services">next</NavLink>
            </div>
            
          </div>

        </div>
      </section>

    </>
  );
}

export default StepGuestDetails;