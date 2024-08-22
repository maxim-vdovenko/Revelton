import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Main from './pages/Main';
import StepContactInfo from './pages/StepContactInfo';
import StepGuestDetails from './pages/StepGuestDetails';
import StepExtraServices from './pages/StepExtraServices';
import StepCompleted from './pages/StepCompleted';

const App = () => {
  const server = 'http://161.35.202.30:7070/api/v1';
  const location = useLocation();
  const [homePage, setHomePage] = useState('');

  useEffect(() => {
    const url = location.pathname;
    setHomePage(url === '/' ? 'main--page-home' : '');
  }, [location]);

  return (
    <main className={`main ${homePage}`}>
      
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/step-contact-information" element={<StepContactInfo server={server} />} />
        <Route path="/step-guest-details" element={<StepGuestDetails server={server} />} />
        <Route path="/step-extra-services" element={<StepExtraServices server={server} />} />
        <Route path="/step-completed" element={<StepCompleted server={server} />} />
      </Routes>

    </main>
  );
}

export default App;
