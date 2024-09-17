import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';
import StepBar from '../components/StepBar';
import Order from '../components/Order';

import imgParking from '../img/extra-services/parking.png';
import imgBreakfast from '../img/extra-services/breakfast.png';
import imgAccommodation from '../img/extra-services/pet-accommodation.png';

const StepExtraServices = ({...props}) => {

  return (
    <>
      <Header
        classPrefix={'header--narrow'} 
        language={props.language}
        setLanguage={props.setLanguage}
      />

      <section className="step">
        <div className="container">

          <StepBar barPrev={50} barCurrent={75}>3</StepBar>

          <div className="step__container">

            <div className="extra-services">
              
              <div className="titleBlock">
                <h2>Extra services</h2>
                <p>Add the final touches to your stay</p>
              </div>

              <div className="extra-services__cont">

                {ExtraServicesBox({
                  img: imgParking, 
                  title: 'Parking', 
                  price: '€5', 
                  info: 'Per 1 parking per night', 
                  text: 'Parking is located next to the hotel. Please note that the total price is calculated per parking spot for the entire duration of your stay. If you require parking for fewer nights, feel free to reach out to us in the chat',
                  button: 'order'
                })}

                {ExtraServicesBox({
                  img: imgBreakfast, 
                  title: 'Breakfast', 
                  price: '€16', 
                  info: 'Per 1 guest per night', 
                  text: '<p>Breakfast is available daily from 7:00 to 10:00 and includes cold cuts, hot dishes, coffee, and tea.</p><p>During low seasons, breakfast may be served in-room for your convenience.</p><p>Children up to 3 years old enjoy complimentary breakfast. For children aged 3 years and older, there is a 50% discount on breakfast</p>',
                  button: 'order'
                })}

                {ExtraServicesBox({
                  img: imgAccommodation, 
                  title: 'Pet accommodation', 
                  price: '€15', 
                  info: 'Per 1 pet per night', 
                  text: 'Parking is located next to the hotel. Please note that the total price is calculated per parking spot for the entire duration of your stay. If you require parking for fewer nights, feel free to reach out to us in the chat',
                  button: 'order'
                })}

              </div>

            </div>

            <Order 
              title='Your order' 
              data={[
                {
                  info: 'Extra guest',
                  title: '€ 10.00 x 3 night x 1 guest',
                  value: '€ 30.00'
                },
                {
                  info: 'Breakfast',
                  title: '€ 16.00 x 3 night x 1 guest',
                  value: '€ 48.00'
                },
                {
                  title: 'VAT included',
                  value: '€ 6.3'
                },
                {
                  title: 'Total to pay',
                  value: '€ 78'
                }
              ]}
            />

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

const ExtraServicesBox = ({...data}) => {
  const [selected, setSelected] = useState(false);
  const [openText, setOpenText] = useState(false);
  const [textHeight, setTextHeight] = useState(0);

  return (
    <div className={`extra-services__box ${selected ? 'selected' : ''}`}>
      <div className="extra-services__img"><img src={data.img} alt="img" /></div>
      <div className="extra-services__head">
        <div className="extra-services__head-unit">
          <span className="extra-services__title">{data.title}</span>
        </div>
        <div className="extra-services__head-unit">
          <span className="extra-services__price">{data.price}</span>
          <span className="extra-services__info">{data.info}</span>
        </div>
      </div>

      <div className={`extra-services__text ${openText ? 'open' : ''}`} style={{height: textHeight + 'px'}}>
        <div className="extra-services__text-cont">
          <p>{data.text}</p>
        </div>
      </div>

      <div className="extra-services__body">
        <div className="extra-services__body-unit">
          <span className={`detailsButt ${openText ? 'active' : ''}`} onClick={(e) => {
            const h = e.currentTarget.closest('.extra-services__box').querySelector('.extra-services__text-cont').offsetHeight;
            setTextHeight(!openText ? h : 0);
            setOpenText(!openText);
          }}>See details</span>
        </div>
        <div className="extra-services__body-unit">
          <span className={`button ${selected ? 'button--tertiary' : 'button--secondary'}`} onClick={() => {
            setSelected(!selected);
          }}>{selected ? 'remove' : 'order'}</span>
        </div>
      </div>
    </div>
  )
}

export default StepExtraServices;