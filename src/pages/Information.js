import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';

const Information = ({...props}) => {
  const location = useLocation();
  const { state } = location;

  const [stateIndex, setStateIndex] = useState(null);
  const [menuList, setMenuList] = useState([
    {
      title: 'In the hotel',
      quantity: 7
    },
    {
      title: 'In the city',
      quantity: 4
    },
    {
      title: 'For emergency',
      quantity: 3
    }
  ]);

  useEffect(() => {
    setStateIndex(state ? state.index : 0);
  }, []);

  return (
    <>
      <Header language={props.language} setLanguage={props.setLanguage} />
      
      <section className="titleWrapper">

        <div className="container">

          <div className="titleWrapper__block">
            <h1>Useful information</h1>
          </div>
          
        </div>

      </section>  

      <section className="information">

        <div className="container">

          <div className="navigation-menu">
            <ul className="navigation-menu__list">
              {menuList.map((element, index) => {
                return <li key={index} onClick={() => setStateIndex(index)} className={stateIndex === index ? 'active' : ''}><span>{element.title} <b>{element.quantity}</b></span></li>
              })}
            </ul>
          </div>

          <div className="information__block">

            <div className="information__block-side">

              <div className="information__box">
                <div className="information__box-icon information__box-icon--cleaning" />
                <span className="information__box-title">Cleaning schedule</span>
                <div className="information__box-text">
                  <p>Light cleaning: every 4 days. <br />General cleaning: every 6 days and after check-out.</p>
                  <p>We clean and disinfect apartments with recommended by WHO products to ensure you have a safe stay</p>
                </div>
              </div>

              <div className="information__box">
                <div className="information__box-icon information__box-icon--accessories" />
                <span className="information__box-title">Toilet paper and other supplies</span>
                <div className="information__box-text">
                  <p>You can find toilet paper, trash bags, and other supplies in the lobby on the 0 floor</p>
                </div>
              </div>

              <div className="information__box">
                <div className="information__box-icon information__box-icon--rubbish" />
                <span className="information__box-title">Where to throw rubbish</span>
                <div className="information__box-text">
                  <p>Just leave it near your apartment, and in the morning we will pick it up! <a href='/'>Where to find the containers</a></p>
                </div>
              </div>

              <div className="information__box">
                <div className="information__box-icon information__box-icon--smoking" />
                <span className="information__box-title">Smoking area</span>
                <div className="information__box-text">
                  <p>The smoking area is located on the terrace on the 2-nd floor</p>
                </div>
              </div>

            </div>  

            <div className="information__block-side">

              <div className="information__box">
                <div className="information__box-icon information__box-icon--cozy" />
                <span className="information__box-title">Cozy lounge area</span>
                <div className="information__box-text">
                  <p>The lounge is situated on the first floor. Feel free to use it! 🙂</p>
                </div>
              </div>

              <div className="information__box">
                <div className="information__box-icon information__box-icon--kids" />
                <span className="information__box-title">Kids area</span>
                <div className="information__box-text">
                  <p>You can play here with kids 🙂 <br/> <a href='/'>Video, how to get to the kids area</a></p>
                </div>
              </div>

              <div className="information__box">
                <div className="information__box-icon information__box-icon--instructions" />
                <span className="information__box-title">Instructions for appliances</span>
                <div className="information__box-text">
                  <ul>
                    <li>TV channels</li>
                    <li>Washing machine</li>
                    <li>Microwave</li>
                    <li>Safe</li>
                    <li>Chair bed</li>
                    <li>Cooking plate</li>
                    <li>Coffee maker</li>
                    <li>Double sofa bed</li>
                  </ul>
                </div>
              </div>

            </div> 



          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Information;