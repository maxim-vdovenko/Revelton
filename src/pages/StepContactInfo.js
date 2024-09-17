import { useId, useState, useEffect } from 'react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';
import { Field, SelectField } from '../components/Fields';

import Header from '../components/Header';
import StepBar from '../components/StepBar';

const StepContactInfo = ({...props}) => {
  const domain = process.env.REACT_APP_DOMAIN;
  const id = useId();
  const options = [
    { value: 'chocolate', label: 'Chocolate' },
    { value: 'strawberry', label: 'Strawberry' },
    { value: 'vanilla', label: 'Vanilla' }
  ];

  console.log('domain - ', domain)

  const typeTrip = ['business', 'holiday', 'staycation', 'remote work', 'family visit', 'other'];
  const [trip, setTrip] = useState([false, false, false, false, false, false]);

  const [nextActive, setNextActive] = useState(false);
  const [addFields, setAddFields] = useState(false);


  const [contactData, setContactData] = useState(null);

  const [name, setName] = useState(null);
  const [surname, setSurname] = useState(null);
  const [phone, setPhone] = useState(null);
  const [date, setDate] = useState(null);
  const [citizenship, setCitizenship] = useState(null);
  const [address, setAddress] = useState(null);
  const [city, setCity] = useState(null);
  const [country, setCountry] = useState(null);

  const [companyName, setCompanyName] = useState(null);
  const [externalIdentifier, setExternalIdentifier] = useState(null);
  const [taxIdentifier, setTaxIdentifier] = useState(null);
  const [addressLine1, setAddressLine1] = useState(null);
  const [addressLine2, setAddressLine2] = useState(null);
  const [companyCity, setCompanyCity] = useState(null);
  const [postalCode, setPostalCode] = useState(null);
  const [companyCountry, setCompanyCountry] = useState(null);
  const [invoicingEmail, setInvoicingEmail] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState(null);
  

  const url = domain + '/hotel/products/';




  useEffect(() => {
    const conditionMain = name && surname && phone && date && citizenship && address && city && country;
    const conditionCompany = companyName && externalIdentifier && taxIdentifier && addressLine1 && companyCity && postalCode && companyCountry && invoicingEmail && phoneNumber;

    if (conditionMain && !addFields) {
      setNextActive(true); 
    } else if (conditionCompany && conditionMain && addFields) {
      setNextActive(true); 
    } else {
      setNextActive(false); 
    }
  }, [name, surname, phone, date, citizenship, address, city, country, addFields,
      companyName, externalIdentifier, taxIdentifier, addressLine1, companyCity, 
      postalCode, companyCountry, invoicingEmail, phoneNumber]
  );





  const sendAPI = async () => {
    // const answer = await axios.get(props.domain + `/public-api-get-exchange?pair=${pair}`);
    const docs = await axios(domain + `/v3/api-docs`);
    console.log(docs)
    // if (answer.status === 200) {
    // }
  }


  return (
    <>
      <Header
        classPrefix={'header--narrow'} 
        language={props.language}
        setLanguage={props.setLanguage}
      />

      <section className="step">
        <div className="container">

          <StepBar barPrev={0} barCurrent={25}>1</StepBar>

          <div className="step__container">

            <div className="titleBlock">
              <h2>Contact Information</h2>
              <p>Enter the details of the main guest</p>
            </div>

            <div className="step__field step__field--first">

              <Field 
                title={'Name'}
                required={true}
                mask={false}
                placeholder={'First name'}
                setValue={setName}
              />

              <Field 
                title={'Surname'}
                required={true}
                mask={false}
                placeholder={'Second name'}
                setValue={setSurname}
              />

              <Field 
                title={'Phone number'}
                required={true}
                mask={'+1 (___) ___ __ __'}
                replacement={{ _: /\d/ }}
                placeholder={'+0 000 000 00 00'}
                phoneInf={true}
                setValue={setPhone}
              />

              <Field 
                title={'Date of birth'}
                required={true}
                mask={'dd/mm/yyyy'}
                replacement={{ d: /\d/, m: /\d/, y: /\d/ }}
                placeholder={'00/00/0000'}
                dateInf={true}
                setValue={setDate}
              />

              <SelectField 
                title={'Citizenship'}
                required={true}
                placeholder={'Country'}
                options={options}
                setValue={setCitizenship}
              />

            </div>

            <div className="subTitleBlock">
              <h3>Place of Residence</h3>
            </div>

            <div className="step__field">

              <Field 
                title={'Address'}
                required={true}
                mask={false}
                placeholder={'Street, building'}
                setValue={setAddress}
              />

              <Field 
                title={'City'}
                required={true}
                mask={false}
                placeholder={'City'}
                setValue={setCity}
              />

              <SelectField 
                title={'Country'}
                required={true}
                placeholder={'Country'}
                options={options} 
                setValue={setCountry}
              />

            </div>

            <div className="subTitleBlock">
              <h3>Type of trip</h3>
              <p>Choose all that apply</p>
            </div>

            <div className="step__type">

              {(typeTrip && typeTrip.length) ? typeTrip.map((element, index) => {
                const idKey = `type-check-${index}-${id}`;
                return <div className="checkButton checkButton--quaternary" key={idKey}>

                  <input type="checkbox" id={idKey} defaultChecked={trip[index]} onChange={() => {
                    let tr = trip;
                    tr[index] = !tr[index];
                    setTrip(tr);

                    if (element === 'business') {
                      setAddFields(!addFields);
                    }
                   }} />

                  <label htmlFor={idKey}>{element}</label>
                </div>
              }): false}

            </div>

            <div className={`step__field step__field--business ${addFields ? 'active' : ''}`}>

              <div className="subTitleBlock">
                <h3>Company</h3>
              </div>

              <Field 
                title={'Company name'}
                required={true}
                mask={false}
                placeholder={'Street, building'}
                setValue={setCompanyName}
              />

              <Field 
                title={'External identifier'}
                required={true}
                mask={false}
                placeholder={'External identifier'}
                setValue={setExternalIdentifier}
              />

              <Field 
                title={'Tax identifier'}
                required={true}
                mask={'_________'}
                replacement={{ _: /\d/ }}
                placeholder={'000000000'}
                setValue={setTaxIdentifier}
              />

              <Field 
                title={'Address line 1'}
                required={true}
                mask={false}
                placeholder={''}
                setValue={setAddressLine1}
              />

              <Field 
                title={'Address line 2'}
                required={false}
                mask={false}
                placeholder={''}
                setValue={setAddressLine2}
              />

              <Field 
                title={'City'}
                required={true}
                mask={false}
                placeholder={'City'}
                setValue={setCompanyCity}
              />

              <Field 
                title={'Postal code'}
                required={true}
                mask={false}
                placeholder={'Postal code'}
                setValue={setPostalCode}
              />

              <SelectField 
                title={'Country'}
                required={true}
                placeholder={'Country'}
                options={options} 
                setValue={setCompanyCountry}
              />

              <Field 
                title={'Invoicing email'}
                required={true}
                mask={false}
                placeholder={'mail@mail.com'}
                setValue={setInvoicingEmail}
              />

              <Field 
                title={'Phone number'}
                required={true}
                mask={'+1 (___) ___ __ __'}
                replacement={{ _: /\d/ }}
                placeholder={'+0 000 000 00 00'}
                setValue={setPhoneNumber}
              />

            </div>

            <div className="subTitleBlock">
              <h3>Rules and agreements</h3>
              <span className="subTitleBlock__agreements">By proceeding with the check-in, you agree to our <NavLink to="/">Terms of Use</NavLink>, <NavLink to="/">Privacy Policy</NavLink> and <NavLink to="/">House Rules</NavLink></span>
            </div>
            
            <div className="step__button">
              {nextActive ? 
                <NavLink className="button" to="/step-guest-details">next</NavLink>
              : 
                <button className="button button--disabled" onClick={() => {

                  console.log('--------------------------');
                  // console.log(name + ' - ' + surname + ' - ' + phone + ' - ' + date + ' - ' + citizenship);
                  // console.log(address + ' - ' + city + ' - ' + country);

                  console.log(companyName + ' - ' + externalIdentifier + ' - ' + taxIdentifier + ' - ' + addressLine1 + ' - ' + addressLine2);
                  console.log(companyCity + ' - ' + postalCode + ' - ' + companyCountry + ' - ' + invoicingEmail + ' - ' + phoneNumber);

                }}>next</button>
              }
            </div>
            
          </div>

        </div>
      </section>

    </>
  );
}

export default StepContactInfo;