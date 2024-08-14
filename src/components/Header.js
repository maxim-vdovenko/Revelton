import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import Language from './Language';

const Header = () => {

  return (
    <header className="header header--narrow">

      <div className="container">

        <div className="row">

          <div className="col">
            <Link className="logo" to="/" /> 
          </div>

          <div className="col">

            <Language />

          </div>

        </div>

      </div>

    </header>
  ) 
}

export default Header;
