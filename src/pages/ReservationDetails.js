import { useState, useEffect } from 'react';
import axios from 'axios';
import { jsPDF } from "jspdf";
import { NavLink } from 'react-router-dom';
import { getQueryParameter, dateInfo, nightInfo, getHotelInfo } from '../components/AddonFunctions';

import Header from '../components/Header';
import Footer from '../components/Footer';
import { ModalDone } from '../components/Modals';

const ReservationDetails = ({...props}) => {
  const domain = process.env.REACT_APP_DOMAIN;

  const [dataOriginal, setDataOriginal] = useState(null);
  const [data, setData] = useState(null);
  
  const [hotelName, setHotelName] = useState(null);
  const [hotelFullAddress, setHotelFullAddress] = useState(null);

  const [guestName, setGuestName] = useState(null);
  const [guestSurname, setGuestSurname] = useState(null);
  const [guestQuantity, setGuestQuantity] = useState(null);
  
  const [PDF, setPDF] = useState(true);
  const [activeDone, setActiveDone] = useState(false);

  useEffect(() => {
    getAPI_ReservationDetails();
    getAPIGuest();
  }, []);

  useEffect(() => {
    if (!dataOriginal) return;

    const info = getHotelInfo(dataOriginal);
    let infoData = dataOriginal;
    infoData.startUtc = 'startUtc' in dataOriginal ? dateInfo(dataOriginal.startUtc, props.language) : '-';
    infoData.endUtc = 'endUtc' in dataOriginal ? dateInfo(dataOriginal.endUtc, props.language) : '-';
    infoData.timeDifference = nightInfo(infoData.startUtc, infoData.endUtc, props.language);
    // infoData.timeDifference = nightInfo('10.27.2024', '10.27.2024', props.language);
    infoData.nights = infoData.timeDifference.days;

    setData(infoData);
    
    setHotelName(info.name);
    setHotelFullAddress(info.fullAddress);

    // console.log('--useEffect---------------------------');
    // console.log( dataOriginal )
    // console.log( infoData.startUtc )
    // console.log( infoData.endUtc )
    // console.log( infoData.nights )

  }, [dataOriginal]);

  const getAPIGuest = async () => {
    const token = getQueryParameter('token');
    const guest = await axios.get(`${domain}/companions/${token}`);

    if (guest.status === 200) {
      const companions = guest.data.companions;
      setGuestName(companions[0].firstName);
      setGuestSurname(companions[0].lastName);
      setGuestQuantity(companions.length);
    }
  }

  const getAPI_ReservationDetails = async () => {
    const token = getQueryParameter('token');

    await axios({
      method: 'get',
      url: `${domain}/reservation/${token}`
    })
    .then((response) => {
      if (response.status === 200) {
        setDataOriginal(response.data);
      }
    }, error => {
      console.log(error);
    });
  }

  // const getAPIpdf = async () => {
  //   const token = getQueryParameter('token');
  //   const file = await axios.get(`${domain}/reservation/invoice/${token}`);

  //   console.log('--getAPIpdf-------------------------');
  //   console.log(file);
  // }

  const getAPIpdf = () => {
    const indentLeft = 30;
    const doc = new jsPDF({orientation: 'portrait', unit: 'pt', format: 'a4', compress: true});
    
		doc.setFont('Helvetica', 'bold').setFontSize(22).text('Reservation details', indentLeft, 30, null, null);
    doc.setFont('Helvetica', 'normal').setFontSize(16).setTextColor(130, 130, 130).text('Everything you need to know', indentLeft, 55, null, null);

    doc.setDrawColor(130, 130, 130);
    doc.setLineWidth(1).line(indentLeft, 75, 400, 75);
    
    doc.setFont('Helvetica', 'bold').setFontSize(14).setTextColor(0, 0, 0).text('Reservation details', indentLeft, 100, null, null);
    doc.setFont('Helvetica', 'normal').setFontSize(10).setTextColor(130, 130, 130).text('Check-in and Check-out', indentLeft, 130, null, null);
    doc.setFont('Helvetica', 'normal').setFontSize(14).setTextColor(0, 0, 0).text(data.startUtc + ' – ' + data.endUtc + ', ' + data.nights + ' night', indentLeft, 150, null, null);
  
    doc.setFont('Helvetica', 'normal').setFontSize(10).setTextColor(130, 130, 130).text('Main Guest', indentLeft, 180, null, null);
    doc.setFont('Helvetica', 'normal').setFontSize(14).setTextColor(0, 0, 0).text(guestName + ' ' + guestSurname, indentLeft, 200, null, null);

    doc.setFont('Helvetica', 'normal').setFontSize(10).setTextColor(130, 130, 130).text('Guests', indentLeft, 230, null, null);
    doc.setFont('Helvetica', 'normal').setFontSize(14).setTextColor(0, 0, 0).text(guestQuantity + ' adult', indentLeft, 250, null, null);

    doc.setFont('Helvetica', 'normal').setFontSize(10).setTextColor(130, 130, 130).text('Rate', indentLeft, 280, null, null);
    doc.setFont('Helvetica', 'normal').setFontSize(14).setTextColor(0, 0, 0).text(data.rateGroupName, indentLeft, 300, null, null);

    doc.setLineWidth(1).line(indentLeft, 320, 400, 320);

    doc.setFont('Helvetica', 'bold').setFontSize(14).setTextColor(0, 0, 0).text('Property Details', indentLeft, 345, null, null);
    doc.setFont('Helvetica', 'normal').setFontSize(10).setTextColor(130, 130, 130).text('Hotel', indentLeft, 375, null, null);
    doc.setFont('Helvetica', 'normal').setFontSize(13).setTextColor(0, 0, 0).text(hotelName, indentLeft, 395, null, null);
  
    doc.setFont('Helvetica', 'normal').setFontSize(10).setTextColor(130, 130, 130).text('Apartment', indentLeft, 425, null, null);
    doc.setFont('Helvetica', 'normal').setFontSize(13).setTextColor(0, 0, 0).text(hotelFullAddress, indentLeft, 445, null, null);

    doc.save('a4.pdf');
  }

  return (
    <>
      <Header
        language={props.language}
        setLanguage={props.setLanguage}
      />

      {data ? 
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
                      {data ? 
                        <b>{data.startUtc + ' – ' + data.endUtc + ', ' + data.nights + ' night'}</b>
                      : false}
                    </li>

                    {guestName || guestSurname ?
                      <li>
                        <span>Main Guest</span>
                        <b>{guestName + ' ' + guestSurname}</b>
                      </li>
                    : false}
              
                    {guestQuantity ? 
                      <li>
                        <span>Guests</span>
                        <b>{guestQuantity} adult</b>
                      </li>
                    :false}
                
                    {data.rateGroupName ? 
                      <li>
                        <span>Rate</span>
                        <b>{data.rateGroupName}</b>
                      </li>
                    : false}
                  </ul>
                </div>

                <div className="reservationDetails__block">
                  <span className="reservationDetails__title">Property Details</span>

                  <ul className="reservationDetails__list">

                    {hotelName ? 
                      <li>
                        <span>Hotel</span>
                        <b>{hotelName}</b>
                      </li>
                    : false}
                 
                    {hotelFullAddress ? 
                      <li>
                        <span>Apartment</span>
                        <b>{hotelFullAddress}</b>
                      </li>
                    : false}  

                  </ul>
                </div>

              </div>

              <div className="step__button">
                <NavLink className="button button--tertiary" to="/">back</NavLink>
                <button className="button" onClick={() => {
                  if (!PDF) return;
                  getAPIpdf();
                  setActiveDone(true);
                }}>Download PDF</button>
              </div>

            </div>

          </div>

        </section>  
      : 
        <div className="preloader"></div>
      }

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