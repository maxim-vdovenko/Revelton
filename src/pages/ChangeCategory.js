import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Order from '../components/Order';
import Availability from '../components/Availability';


const ChangeCategory = ({...props}) => {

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
              <h2>Change category</h2>
              <p>Choose another apartment category from the list below</p>
            </div>

            <div className="timeBlock">

              <div className="timeBlock__start">
                <span className="timeBlock__title">Check-in</span>
                <div className="timeBlock__value"><span>Tue 21 Nov</span><b>14:00</b></div>
              </div>

              <div className="timeBlock__separator" />

              <div className="timeBlock__end">
                <span className="timeBlock__title">Check-out</span>
                <div className="timeBlock__value"><span>Wed 22 Nov</span><b>12:00</b></div>
              </div>

            </div>



            <div className="availability-wrapper availability-wrapper--indentMin">

              <Availability 
                selected={true}
                address={'Kaleju iela 59, Lv-1050Riga Latvia'}
                title={'Revelton Suites'}
                price={'€ 198.00'}
              />

              <Availability 
                selected={false}
                address={'Kaleju iela 59, Lv-1050Riga Latvia'}
                title={'Revelton Suites'}
                price={'€ 220.05'}
              />

            </div>

            <Order 
              title='Your order' 
              data={[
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
              <NavLink className="button button--tertiary" to="/">back</NavLink>
              <button className="button">confirm and pay</button>
            </div>




          </div>

        </div>

      </section>  

      <Footer />
    </>
  );
}

export default ChangeCategory;