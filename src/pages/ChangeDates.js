import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { SelectField } from '../components/Fields';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Order from '../components/Order';
import Availability from '../components/Availability';


const ChangeDates = ({...props}) => {
  const dateOptions = [
    { value: 'value1', label: 'Wed, 22 Nov — Fri, 24 Jul' },
    { value: 'value2', label: 'Wed, 22 Nov — Fri, 24 Jul' },
    { value: 'value3', label: 'Wed, 22 Nov — Fri, 24 Jul' }
  ];

  const [dateSelected, setDateSelected] = useState(null);
  const [data, setData] = useState(null);


  useEffect(() => {
    if (!dateSelected && data) {
      setData(null)
    }
  }, [dateSelected, data]);

  const availabilityAPI = () => {

    console.log('000')
    setData(true);
  }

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
              <h2>Change dates</h2>
              <p>These are your current dates.<br />Select new dates to see available apartments</p>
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

            <div className="subTitleBlock subTitleBlock--change">
              <h3>Pick your preferred dates</h3>
            </div>

            <SelectField 
              title={'Check-in — Check-out'}
              required={false}
              placeholder={'Select new dates'}
              options={dateOptions}
              setValue={setDateSelected}
            />

            {data ?
              <div className="step__availability">
                <button className="button button--secondary" onClick={() => {
                  if (!dateSelected) return;
                  availabilityAPI();
                }}>check availability</button>
              </div>
            : false}


            {data ?
              <div className="availability-wrapper">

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
            : false}







            {data ?
              <Order 
                title='Your order' 
                data={[
                  {
                    title: '€ 10.00 x 3 night x 1 guest',
                    value: '€ 30.00'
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
            : false}

            <div className="step__button">
              <NavLink className="button button--tertiary" to="/">back</NavLink>
              <button className={`button ${!dateSelected ? 'button--disabled' : ''}`} onClick={() => {
                if (!dateSelected) return;
                availabilityAPI();
              }}>check availability</button>
            </div>

          </div>

        </div>

      </section>  

      <Footer />
    </>
  );
}

export default ChangeDates;