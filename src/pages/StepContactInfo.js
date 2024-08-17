import React from 'react';
import Select from 'react-select'
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';
import StepBar from '../components/StepBar';

const StepContactInfo = () => {

  const options = [
    { value: 'chocolate', label: 'Chocolate' },
    { value: 'strawberry', label: 'Strawberry' },
    { value: 'vanilla', label: 'Vanilla' }
  ]

  return (
    <>
      <Header classPrefix={'header--narrow'} />
      
      <section className="step">
        <div className="container">

          <StepBar barPrev={0} barCurrent={25}>1</StepBar>

          <div className="step__container">

            <div className="titleBlock">
              <h2>Contact Information</h2>
              <p>Enter the details of the main guest</p>
            </div>

            <div className="step__field step__field--first">

              <div className="input-field">
                <span className="input-field__title">Name<sup>*</sup></span>
                <div className="input-field__block">
                  <input className="input-field__value" type="text" placeholder="First name" />
                  <div className="input-field__clean" />
                </div>
              </div> 

              <div className="input-field">
                <span className="input-field__title">Surname<sup>*</sup></span>
                <div className="input-field__block">
                  <input className="input-field__value" type="text" placeholder="Second name" />
                  <div className="input-field__clean" />
                </div>
              </div> 

              <div className="input-field">
                <span className="input-field__title">Phone number<sup>*</sup></span>
                <div className="input-field__block">
                  <input className="input-field__value" type="text" placeholder="+0 000 000 00 00" />
                  <div className="input-field__clean" />
                </div>
              </div> 

              <div className="input-field">
                <span className="input-field__title">Date of birth<sup>*</sup></span>
                <div className="input-field__block">
                  <input className="input-field__value" type="text" placeholder="00/00/0000" />
                  <div className="input-field__clean" />
                </div>
              </div> 

              <div className="input-field">
                <span className="input-field__title">Citizenship<sup>*</sup></span>
                <div className="input-field__block">

                  <Select 
                    // defaultMenuIsOpen
                    // openOnFocus={true}
                    // autofocus={true}
                    // menuIsOpen
                    className="input-field__select" 
                    classNamePrefix="input-field"
                    placeholder="Country" 
                    options={options} 
                  />

                  <div className="input-field__clean input-field__clean--select" />
                
                </div>
              </div> 

            </div>

            <div className="subTitleBlock">
              <h3>Place of Residence</h3>
            </div>

            <div className="step__field">

              <div className="input-field">
                <span className="input-field__title">Address<sup>*</sup></span>
                <div className="input-field__block">
                  <input className="input-field__value" type="text" placeholder="Street, building" />
                  <div className="input-field__clean" />
                </div>
              </div> 

              <div className="input-field">
                <span className="input-field__title">City<sup>*</sup></span>
                <div className="input-field__block">
                  <input className="input-field__value" type="text" placeholder="City" />
                  <div className="input-field__clean" />
                </div>
              </div> 

              <div className="input-field">
                <span className="input-field__title">Country<sup>*</sup></span>
                <div className="input-field__block">

                  <Select 
                    // defaultMenuIsOpen
                    // openOnFocus={true}
                    // autofocus={true}
                    // menuIsOpen
                    className="input-field__select" 
                    classNamePrefix="input-field"
                    placeholder="Country" 
                    options={options} 
                  />

                  <div className="input-field__clean input-field__clean--select" />
                  
                </div>
              </div> 

            </div>

            <div className="subTitleBlock">
              <h3>Type of trip</h3>
              <p>Choose all that apply</p>
            </div>

            <div className="step__type">
              <span className="button button--quaternary">business</span>
              <span className="button button--quaternary">holiday</span>
              <span className="button button--quaternary">staycation</span>
              <span className="button button--quaternary">remote work</span>
              <span className="button button--quaternary">family visit</span>
              <span className="button button--quaternary">other</span>
            </div>

            <div className="subTitleBlock">
              <h3>Rules and agreements</h3>
              <span className="subTitleBlock__agreements">By proceeding with the check-in, you agree to our <NavLink to="/">Terms of Use</NavLink>, <NavLink to="/">Privacy Policy</NavLink> and <NavLink to="/">House Rules</NavLink></span>
            </div>

            <div className="step__button">
              <NavLink className="button" to="/step-guest-details">next</NavLink>
            </div>
            
          </div>

        </div>
      </section>

    </>
  );
}

export default StepContactInfo;