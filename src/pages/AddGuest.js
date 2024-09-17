import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { SelectField } from '../components/Fields';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Order from '../components/Order';
import Availability from '../components/Availability';


const AddGuest = ({...props}) => {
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
        

            <div className="step__button">
              <NavLink className="button button--tertiary" to="/">back</NavLink>
              <button className={`button button--disabled`} >next</button>
            </div>

          </div>

        </div>

      </section>  

      <Footer />
    </>
  );
}

export default AddGuest;