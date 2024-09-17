import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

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


const App = () => {
  const location = useLocation();
  const [homePage, setHomePage] = useState('');

/*
ca8b034e-2de7-41cf-afe8-b01a00d8e9e2
ca8b034e2de741cfafe8b01a00d8e9e2
*/


  useEffect(() => {
    const url = location.pathname;
    setHomePage(url === '/' ? 'main--page-home' : '');
  }, [location]);

  return (
    <main className={`main ${homePage}`}>
      
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/step-contact-information" element={<StepContactInfo />} />
        <Route path="/step-guest-details" element={<StepGuestDetails />} />
        <Route path="/step-extra-services" element={<StepExtraServices />} />
        <Route path="/step-completed" element={<StepCompleted />} />

        <Route path="/reservation-details" element={<ReservationDetails />} />
        <Route path="/change-dates" element={<ChangeDates />} />
        <Route path="/change-category" element={<ChangeCategory />} />
        <Route path="/add-guest" element={<AddGuest />} />
        <Route path="/cancel-reservation" element={<CancelReservation />} />
      </Routes>

    </main>
  );
}

export default App;
