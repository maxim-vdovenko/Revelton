import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';



const ChangeCategory = () => {


  return (
    <>
      <Header />
      
      <section className="step step--topIndent">

        <div className="container">

          <div className="step__container">

            <div class="titleBlock">
              <h2>Change category</h2>
              <p>Choose another apartment category from the list below</p>
            </div>


          </div>

        </div>

      </section>  

      <Footer />
    </>
  );
}

export default ChangeCategory;