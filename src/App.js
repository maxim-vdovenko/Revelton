import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ChatWidget } from './components/ChatWidget';
import { Helmet } from "react-helmet";

import Main from './pages/Main';
import StepContactInfo from './pages/StepContactInfo';
import StepGuestDetails from './pages/StepGuestDetails';
import StepExtraServices from './pages/StepExtraServices';
import StepCompleted from './pages/StepCompleted';

import ReservationDetails from './pages/ReservationDetails';
import ChangeDates from './pages/ChangeDates';
import ChangeCategory from './pages/ChangeCategory';
import AddGuest from './pages/AddGuest';
import CancelReservation from './pages/CancelReservation';
import Recommendations from './pages/Recommendations';
import Information from './pages/Information';

const App = () => {
  const location = useLocation();
  const [homePage, setHomePage] = useState('');
  const [language, setLanguage] = useState('EN');
  const [lang, setLang] = useState(null);

  // useEffect(() => {
  //   const title = 'ReveltonStudiosFrantiskovyLazne1';
  //   let titleNew = [];

  //   title.split('').forEach((letter, index) => {
  //     if (letter === letter.toUpperCase() && index) {
  //       titleNew.push(' ' + letter)
  //     } else {
  //       titleNew.push(letter)
  //     }
  //   })

  //   titleNew = titleNew.join('');

  //   console.log( title)
  //   console.log( titleNew )

  // }, []);

  useEffect(() => {
    setLang(ChatWidget(language))
  }, []);

  useEffect(() => {
    setLang(ChatWidget(language))
  }, [language]);

  useEffect(() => {
    const url = location.pathname;
    setHomePage(url === '/' ? 'main--page-home' : '');
  }, [location]);

  return (
    <>
      <Helmet onChangeClientState={language => {
        const script = document.createElement('script');
        script.className = 'script-language';
        script.type = 'text/javascript';
        script.innerHTML = lang;

        const head = document.getElementsByTagName('head')[0];
        const body = document.getElementsByTagName('body')[0];

        const jsList = head.querySelectorAll('[src="https://web-messenger.bookboost.io/bookboost.4.0.1.min.js"]');
        const linkList = body.querySelectorAll('[href="https://web-messenger.bookboost.io/bookboost.4.0.1.css"]');

        const iframeList = body.querySelectorAll('#web-messenger-container');
        const scriptList = head.querySelectorAll('.script-language');

        if (jsList.length) {
          jsList.forEach(element => {
            head.removeChild(element)
          })
        }

        if (linkList.length) {
          linkList.forEach(element => {
            body.removeChild(element)
          })
        }

        if (iframeList.length) {
          iframeList.forEach(element => {
            body.removeChild(element)
          })
        }

        if (scriptList.length) {
          scriptList.forEach(element => {
            head.removeChild(element)
          })
        }

        if (!scriptList.length) {
          setTimeout(() => {
            head.appendChild(script);
          }, 10);
        }
  
      }}>
        <title>Revelton</title>
      </Helmet>

      <main className={`main ${homePage}`}>
        
        <Routes>
          <Route path="/" element={<Main
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/step-contact-information" element={<StepContactInfo 
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/step-guest-details" element={<StepGuestDetails 
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/step-extra-services" element={<StepExtraServices 
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/step-completed" element={<StepCompleted 
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/reservation-details" element={<ReservationDetails 
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/change-dates" element={<ChangeDates 
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/change-category" element={<ChangeCategory 
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/add-guest" element={<AddGuest 
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/cancel-reservation" element={<CancelReservation 
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/recommendations" element={<Recommendations 
            language={language}
            setLanguage={setLanguage}
          />} />
          <Route path="/information" element={<Information 
            language={language}
            setLanguage={setLanguage}
          />} />
        </Routes>

      </main>
    </>
  );
}

export default App;
