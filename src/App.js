import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useParams, useLocation } from "react-router";

import Main from './pages/Main';
import StepContactInfo from './pages/StepContactInfo';
import StepGuestDetails from './pages/StepGuestDetails';
import StepExtraServices from './pages/StepExtraServices';
import StepCompleted from './pages/StepCompleted';

const App = () => {
  // const location = useLocation();

  // useEffect(() => {
  //   // const url = window.location.pathname;
  //   // console.log('url - ', url);

 
  //   const current = location.pathname;
  //   console.log('url - ', current);

  // }, []);

  return (
    <>
      <main className="main">
        
        <Router>

          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/step-contact-information" element={<StepContactInfo />} />
            <Route path="/step-guest-details" element={<StepGuestDetails />} />
            <Route path="/step-extra-services" element={<StepExtraServices />} />
            <Route path="/step-completed" element={<StepCompleted />} />
          </Routes>

        </Router>

      </main>
    </>
  );
}

export default App;
