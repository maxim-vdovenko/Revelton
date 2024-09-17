import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link, NavLink } from 'react-router-dom';

import Language from './Language';

const Header = ({...props}) => {

  return (
    <header className={`header ${props.classPrefix}`}>

      <div className="container">

        <div className="row">

          <div className="col">
            <Link className="logo" to="/" /> 
          </div>

          {!props.classPrefix ? 
            <div className="col">
              <ul className="header__menu">
                <li><NavLink to="/">My stay</NavLink></li>
                <li><NavLink to="/">Extra services</NavLink></li>
                <li><NavLink to="/">Useful info</NavLink></li>
                <li><NavLink to="/">Recommendations</NavLink></li>
              </ul>
              <span className="button button--quaternary">Loyalty Program</span>
            </div>
          : false}
  
          <div className="col">

            {!props.classPrefix ? 
              <div className="header__info">
                <div className="header__info-box">
                  <p>04/04/2024</p>
                  <p>Thursday</p>
                </div>

                <div className="header__info-box">
                  <p><b>12°С</b></p>
                  <p>Clear sky today in Prague</p>
                </div>
              </div>
            : false}

            <Language 
              language={props.language}
              setLanguage={props.setLanguage}
            />

            {!props.classPrefix ? 
              <div className="header__nav">
                <span></span>
                <span></span>
                <span></span>
              </div>
            : false}

          </div>

        </div>

      </div>

    </header>
  ) 
}

export default Header;
