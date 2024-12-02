import { useState, useEffect } from 'react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { getQueryParameter, transformDateTime, hotelInformation, getHotelInfo, wifiInfo, getWithoutSpaces } from '../components/AddonFunctions';

import Header from '../components/Header';
import Footer from '../components/Footer';

import SwiperHome from '../components/SwiperHome';
import Recommendations from '../components/Recommendations';

import imgParking from '../img/extra-services/parking.png';
import imgBreakfast from '../img/extra-services/breakfast.png';
import imgAccommodation from '../img/extra-services/pet-accommodation.png';

import { ModalManageStay, ModalDone, ModalVideo } from '../components/Modals';

const Main = ({...props}) => {
  const domain = process.env.REACT_APP_DOMAIN;

  const [token, setToken] = useState(null);
  const [dataOriginal, setDataOriginal] = useState(null);
  const [data, setData] = useState(null);

  const [hotelLinks, setHotelLinks] = useState(null);
  const [hotelName, setHotelName] = useState(null);
  const [hotelAddress, setHotelAddress] = useState(null);
  const [hotelFloor, setHotelFloor] = useState(null);
  const [hotelApartment, setHotelApartment] = useState(null);
  const [hotelFloorRoom, setHotelFloorRoom] = useState(null);

  const [activeManageStay, setActiveManageStay] = useState(false);

  const [activeDone, setActiveDone] = useState(false);
  const [activeVideo, setActiveVideo] = useState(false);
  const [copyData, setCopyData] = useState(null);


  useEffect(() => {
    getAPI_ReservationInfo();
  }, []);


  useEffect(() => {
    if (!dataOriginal) return;

    let infoData = dataOriginal;
    infoData.startUtc = 'startUtc' in dataOriginal ? transformDateTime(dataOriginal.startUtc) : '-';
    infoData.endUtc = 'endUtc' in dataOriginal ? transformDateTime(dataOriginal.endUtc) : '-';

    setData(infoData);

    const info = getHotelInfo(dataOriginal);
    setHotelLinks(info.links);
    setHotelName(info.name);
    setHotelAddress(info.address);
    setHotelFloor(info.floor);
    setHotelApartment(info.apartment);
    setHotelFloorRoom(info.floorRoom);

  }, [dataOriginal]);


  const getAPI_ReservationInfo = async () => {
    const tokenValue = getQueryParameter('token');
    setToken(tokenValue);

    await axios({
      method: 'get',
      url: `${domain}/reservation/${tokenValue}`
    })
    .then((response) => {

      if (response.status === 200) {
        setDataOriginal(response.data);

        // console.log('response-------------------');
        // console.log( response.data.startUtc )
      }

    }, error => {
      console.log('error-------------------');
      console.log(error);
    });


    // const info = await axios.get(`${domain}/reservation/${tokenValue}`)

    // if (info.status === 200 && info.statusText === 'OK') {
    //   setDataOriginal(info.data);
    //   console.log( info )
    // }
  }


  const onCopyFn = () => {
    setActiveDone(true);
    setTimeout(() => setActiveDone(false), 1000);
  };

  return (
    <>
      <Header
        language={props.language}
        setLanguage={props.setLanguage}
      />

      {data ? 
        <>
        <section className="home">

          <div className="container">

            <div className="home__cont">

              <div className="home__cont-slider">

                <SwiperHome images={data.categoryImages}/>

              </div>

              <div className="home__cont-content">

                <div className="home__top">

                  <div className="home__top-left">
                    <span className="home__info">{hotelName}</span> 
                  </div>

                  <div className="home__top-right">
                    <button className="button button--tertiary" onClick={() => setActiveManageStay(true)}>Manage your stay</button>
                  </div>

                </div>

                <div className="home__time">

                  <div className="home__time-start">
                    <div className="home__time-value"><span>{data.startUtc.date}</span><b>{data.startUtc.time}</b></div>
                    <span className="home__time-title">Check-in</span>
                  </div>
                  
                  <div className="home__time-end">
                    <div className="home__time-value"><span>{data.endUtc.date}</span><b>{data.endUtc.time}</b></div>
                    <span className="home__time-title">Check-out</span>
                  </div>

                </div>

              </div>


              <div className="home__cont-bottom">

                <div className="home__address">
                  <p>{hotelAddress}, <b>{hotelFloorRoom}</b></p>

                  <CopyToClipboard text={`${hotelAddress}, ${hotelFloorRoom}`} onCopy={onCopyFn}>
                    <div className="home__copy" onClick={e => setCopyData(`${hotelAddress}, ${hotelFloorRoom}`)} />
                  </CopyToClipboard>
                </div>

                <div className="home__bottom">

                  <div className="home__bottom-left">

                    <div className="home__code">
                      <p>Code to open Apartment door</p> {data.accessCode ? <b>09456</b> : <p>Not specified</p>}

                      {data.accessCode ? 
                        <CopyToClipboard text={'09456'} onCopy={onCopyFn}>
                          <div className="home__copy" onClick={e => setCopyData('09456')} />
                        </CopyToClipboard>
                      : false}
                    </div>

                    <div className="home__wifi">
                      <p>Wi-Fi <br /> revelton-guests</p><b>reveltonstudios</b>

                      <CopyToClipboard text={'reveltonstudios'} onCopy={onCopyFn}>
                        <div className="home__copy" onClick={e => setCopyData('reveltonstudios')} />
                      </CopyToClipboard>
                    </div>

                  </div>

                  <div className="home__bottom-right">

                    <a className="home__informer" href={hotelLinks.video} target="_blank" rel="noreferrer">
                      <span>How to check-in</span>
                      {/* <div className="home__informer-play" onClick={() => setActiveVideo(true)} /> */}
                      <div className="home__informer-play" />
                    </a>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        <section className="extraServices">

          <div className="container">

            <div className="titleBlock titleBlock--left titleBlock--little"><h2>Extra services</h2></div>

            <div className="extraServices__cont">

              <div className="extraServices__wraper">

                <div className="extraServices__block">

                  <div className="extraServices__box">
                    <div className="extraServices__img">
                      <img src={imgParking} alt="img" />
                      <span className="extraServices__flag">Popular choice</span>
                      <span className="button">order</span>
                    </div>

                    <div className="extraServices__head">
                      <div className="extraServices__head-unit">
                        <span className="extraServices__title">Parking</span>
                        <a className="extraServices__more" href="/">Learn more</a>
                      </div>
                      <div className="extraServices__head-unit">
                        <span className="extraServices__price">€5</span>
                        <span className="extraServices__info">Per 1 parking per night</span>
                      </div>
                    </div>

                  </div>

                </div>

                <div className="extraServices__block">

                  <div className="extraServices__box">
                    <div className="extraServices__img">
                      <img src={imgBreakfast} alt="img" />
                      <span className="button">order</span>
                    </div>

                    <div className="extraServices__head">
                      <div className="extraServices__head-unit">
                        <span className="extraServices__title">Breakfast</span>
                        <a className="extraServices__more" href="/">Learn more</a>
                      </div>
                      <div className="extraServices__head-unit">
                        <span className="extraServices__price">€16</span>
                        <span className="extraServices__info">Per 1 guest per night</span>
                      </div>
                    </div>

                  </div>

                </div>

                <div className="extraServices__block">

                  <div className="extraServices__box">
                    <div className="extraServices__img">
                      <img src={imgAccommodation} alt="img" />
                      <span className="button">order</span>
                    </div>

                    <div className="extraServices__head">
                      <div className="extraServices__head-unit">
                        <span className="extraServices__title">Pet accommodation</span>
                        <a className="extraServices__more" href="/">Learn more</a>
                      </div>
                      <div className="extraServices__head-unit">
                        <span className="extraServices__price">€15</span>
                        <span className="extraServices__info">Per 1 pet per night</span>
                      </div>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        <section className="homeBanner">

          <div className="container">

            <div className="homeBanner__cont">
              <span className="homeBanner__title">Get rewards with Revelton Loyalty</span>
              <a className="button button--secondary" href="/">sign up</a>
            </div>

          </div>

        </section>


        <section className="usefulInformation">

          <div className="container">

            <div className="titleBlock titleBlock--left titleBlock--little"><h2>Useful information</h2></div>

            <div className="usefulInformation__cont">

              <div className="usefulInformation__block">

                <div className="usefulInformation__box">

                  <div className="usefulInformation__head usefulInformation__head--check">
                    <span className="usefulInformation__head-title">Check-in and check-out time</span>
                    <div className="usefulInformation__head-text">
                      <p>Check-in: from 15:00</p>
                      <p>Check-out: until 11:00</p>
                    </div>
                  </div>

                </div>
                
              </div>

              <div className="usefulInformation__block">

                <div className="usefulInformation__box">

                  <div className="usefulInformation__head usefulInformation__head--parking">
                    <span className="usefulInformation__head-title">Parking</span>
                    <div className="usefulInformation__head-text">
                      <p>There is a hotel parking next to the building. Parking lots are limited, please, book a parking space in advance. <a href="/">More details</a></p>
                    </div>
                  </div>

                </div>

              </div>

              <div className="usefulInformation__block">

                <div className="usefulInformation__box">

                  <div className="usefulInformation__head usefulInformation__head--contacts">
                    <span className="usefulInformation__head-title">Contacts</span>
                    <div className="usefulInformation__head-text">
                      <p><a href="/">WhatsApp</a></p>
                      <p><a href="/">info@reveltonstudios.cz</a></p>
                      <p><a href="/">+00 (000) 000-00-00</a></p>
                    </div>
                  </div>

                </div>

              </div>

              <div className="usefulInformation__block">

                <NavLink className="usefulInformation__box" to="/information" state={{index: 0}}>

                  <div className="usefulInformation__body usefulInformation__body--hotel">
                    <span className="usefulInformation__body-title">In the hotel</span>
                    <div className="usefulInformation__body-text">
                      <p>Info about cleaning, guest areas, instructions for appliances and more</p>
                    </div>
                  </div>

                </NavLink>

              </div>

              <div className="usefulInformation__block">

                <NavLink className="usefulInformation__box" to="/information" state={{index: 1}}>

                  <div className="usefulInformation__body usefulInformation__body--city">
                    <span className="usefulInformation__body-title">In the city</span>
                    <div className="usefulInformation__body-text">
                      <p>Groceries, pharmacies, ATM and other places you might need</p>
                    </div>
                  </div>

                </NavLink>

              </div>

              <div className="usefulInformation__block">

                <NavLink className="usefulInformation__box" to="/information" state={{index: 2}}>

                  <div className="usefulInformation__body usefulInformation__body--situations">
                    <span className="usefulInformation__body-title">For urgent situations</span>
                    <div className="usefulInformation__body-text">
                      <p>Where to find first aid kit and local emergency numbers</p>
                    </div>
                  </div>

                </NavLink>

              </div>

            </div>

          </div>

        </section>


        <section className="recommendations">

          <div className="container">

            <div className="titleBlock titleBlock--left titleBlock--little"><h2>Recommendations from Revelton</h2></div>

            <div className="recommendations__cont">

              <Recommendations />

            </div>

          </div>

        </section>

      </>
      : 
        <div className="preloader"></div>
      }


      <ModalManageStay 
        activeManageStay={activeManageStay}
        setActiveManageStay={setActiveManageStay}
      />

      <ModalDone
        title={'Copied!'} 
        activeDone={activeDone}
        setActiveDone={setActiveDone}
      />

      <ModalVideo 
        title={'Washing machine'}
        url={hotelLinks ? hotelLinks.video : false}
        urlMap={hotelLinks ? hotelLinks.map : false}
        activeVideo={activeVideo}
        setActiveVideo={setActiveVideo}
      />

      <Footer />
    </>
  );
}

export default Main;