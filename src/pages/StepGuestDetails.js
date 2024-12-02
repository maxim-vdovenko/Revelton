import { useState, useEffect } from 'react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';

import { ModalConfirmation, ModalDone } from '../components/Modals';
import { Field, SelectField } from '../components/Fields';
import { optionsCountry, getQueryParameter } from '../components/AddonFunctions';

import Header from '../components/Header';
import StepBar from '../components/StepBar';
import Order from '../components/Order';

const StepGuestDetails = ({...props}) => {
  const domain = process.env.REACT_APP_DOMAIN;
  const mewsId = process.env.REACT_APP_MEWS_ID;

  const [activeSuccess, setActiveSuccess] = useState(false);
  const [confirmation, setConfirmation] = useState(false);
  const [confirmationDelete, setConfirmationDelete] = useState(false);

  const [quantity, setQuantity] = useState(0);
  const [allGuests, setAllGuests] = useState([]);
  const [availableGuests, setAvailableGuests] = useState([]);
  const [changesIndex, setChangesIndex] = useState(null);

  const [editCheck, setEditCheck] = useState(false);
  const [addCheck, setAddCheck] = useState(false);
  const [errorSend, setErrorSend] = useState(null);
  const [limiterClick, setLimiterClick] = useState(true);

  const [name, setName] = useState(null);
  const [surname, setSurname] = useState(null);
  const [phone, setPhone] = useState(null);
  const [date, setDate] = useState(null);
  const [citizenship, setCitizenship] = useState(null);

  useEffect(() => {
    getAPIGuest();
  }, []);

  useEffect(() => {
    const leng = allGuests.length;
    let icons = [];

    for(let a = 0; a < quantity; a++) {
      if (!a || a < leng) {
        icons.push(true)
      } else {
        icons.push(false)
      }
    }

    setAvailableGuests(icons);
  }, [quantity, editCheck, addCheck, allGuests]);

  useEffect(() => {
    if (confirmationDelete) {
      let deleteGuest = allGuests;
      deleteGuest.splice(changesIndex, 1);
      postAPIGuest(deleteGuest);
      setConfirmationDelete(false);
    }
  }, [confirmationDelete]);

  const getAPIGuest = async () => {
    const token = getQueryParameter('token');
    const all = await axios.get(`${domain}/companions/${token}`);
    
    if (all.status === 200) {
      if (all.data.availableGuestsNumber) setQuantity(all.data.availableGuestsNumber);
      if (all.data.companions.length) {
        setAllGuests(all.data.companions);
      }
    }
  }

  const postAPIGuest = async (listGuests) => {
    if (!limiterClick) return;
    setLimiterClick(false);
    const token = getQueryParameter('token');
    const url = `${domain}/companion/${token}`
    const list = listGuests.map(e => {
      if (e.phoneNumber[0] === '+') return e;
      else return {...e, phoneNumber: '+' + e.phoneNumber};
    })
    const bodyData = JSON.stringify({"companions": list});

    await axios({
      method: 'post',
      url: url, 
      headers: {'Content-Type': 'application/json'},
      data: bodyData
    })
    .then((response) => {
      if (response.status === 200) {
        if (response.data.companions.length) {

          console.log('Status send: OK');
          onSuccessFn();
       
          setAllGuests(response.data.companions);
          setChangesIndex(null);
          setEditCheck(false);
          setAddCheck(false);
          editFields(false);
          setErrorSend(null);
          setLimiterClick(true);
        };
      }
    }, error => {
      console.log(error);
      setErrorSend(error.message);
      setLimiterClick(true);
    });
  }
  
  const dateFormat = date => {
    const dt = date.split('-');
    return `${dt[2]}/${dt[1]}/${dt[0]}`;
  }
  
  const editFields = (action, index) => {
    setName(action ? allGuests[index].firstName : null);
    setSurname(action ? allGuests[index].lastName : null)
    setPhone(action ? allGuests[index].phoneNumber : null)
    setDate(action ? dateFormat(allGuests[index].birthdate) : null)
    setCitizenship(action ? allGuests[index].nationalityCode : null)
  }

  const checkFields = () => {
    return (name && surname && phone && date && citizenship) ? true : false;
  }

  const onSuccessFn = () => {
    setActiveSuccess(true);
    setTimeout(() => setActiveSuccess(false), 2000);
  };

  return (
    <>
      <Header
        classPrefix={'header--narrow'} 
        language={props.language}
        setLanguage={props.setLanguage}
      />

      <section className="step">
        <div className="container">

          <StepBar barPrev={25} barCurrent={50}>2</StepBar>

          <div className="step__container">

            <div className="titleBlock">
              <h2>Guest Details</h2>
              <p>This information is collected for your safety and it is legally required by local law</p>
            </div>

            <div className="guestBlock">

              {allGuests.map((element, index) => {
           
                return (
                  <div className="guestBlock__container" key={'guest-' + index}>
                
                    <div className="guestBlock__box">
                      <span className="guestBlock__title">{element.mainGuest ? 'Main Guest' : 'Guest ' + (index + 1)}</span>
                      <span className="guestBlock__name">{`${element.firstName} ${element.lastName}`}</span>
                    </div>

                    <div className="guestBlock__box">
                      {(!element.mainGuest ? <button className="icon icon--delete" onClick={() => {

                        setChangesIndex(index);
                        setConfirmation(true);
                        
                      }}/> : false)}
                      <button className="icon icon--edit" onClick={() => {
                        if (editCheck && changesIndex === index) {
                          setChangesIndex(null);
                          setEditCheck(false);
                          editFields(false);
                        } else {
                          setChangesIndex(index);
                          setAddCheck(false);
                          setEditCheck(false);
                          setTimeout(() => setEditCheck(true), 1);
                          editFields(true, index);
                        }
                      }} />
                    </div>

                  </div> 
                )
              })}


              {editCheck || addCheck ? 
                <div className="guestBlock__fields">

                  <div className="titleBlock titleBlock--left"><h4>
                    {editCheck ? `Edit ${!changesIndex ? 'Main Guest' : 'Guest ' + (changesIndex + 1)}` : ''}
                    {addCheck ? `New guest` : ''}
                  </h4></div>

                  <Field 
                    title={'Name'}
                    required={true}
                    mask={false}
                    placeholder={'First name'}
                    value={name}
                    setValue={setName}
                  />

                  <Field 
                    title={'Surname'}
                    required={true}
                    mask={false}
                    placeholder={'Second name'}
                    value={surname}
                    setValue={setSurname}
                  />

                  <Field 
                    title={'Phone number'}
                    required={true}
                    mask={'_ (___) ___ __ __'}
                    replacement={{ _: /\d/ }}
                    placeholder={'0 000 000 00 00'}
                    phoneInf={true}
                    value={phone}
                    setValue={setPhone}
                  />

                  <Field 
                    title={'Date of birth'}
                    required={true}
                    mask={'dd/mm/yyyy'}
                    replacement={{ d: /\d/, m: /\d/, y: /\d/ }}
                    placeholder={'00/00/0000'}
                    dateInf={true}
                    value={date}
                    setValue={setDate}
                  />

                  <SelectField 
                    title={'Citizenship'}
                    required={true}
                    placeholder={'Country'}
                    options={optionsCountry}
                    value={citizenship}
                    setValue={setCitizenship}
                  />

                  <div className="guestBlock__fields-button">
                    <button 
                      className={`button ${checkFields() ? 'button--tertiary' : 'button--disabled'}`} 
                      disabled={!checkFields()} 
                      onClick={() => {

                        if (editCheck && !addCheck) {
                          let edit = allGuests;
                          edit[changesIndex] = {
                            mainGuest: allGuests[changesIndex].mainGuest,
                            mewsId: allGuests[changesIndex].mewsId,
                            firstName: name,
                            lastName: surname,
                            phoneNumber: phone,
                            birthdate: date,
                            nationalityCode: citizenship
                          }
                          postAPIGuest(edit);
                        } 

                        if (!editCheck && addCheck) {
                          postAPIGuest([...allGuests, {
                            mainGuest: false,
                            firstName: name,
                            lastName: surname,
                            phoneNumber: phone,
                            birthdate: date,
                            nationalityCode: citizenship
                          }]);
                        } 

                    }}>Save</button>
                  </div>

                  <div className="guestBlock__message">
                    {errorSend ? 
                      <p className="guestBlock__message-error">{errorSend}</p>
                    : false}
                  </div>

                </div>
              : false}

              <div className="guestBlock__add">

                {allGuests.length ? 
                  <div className="guestBlock__addBox">
                    <button 
                      className={`button button--quaternary ${(quantity <= allGuests.length || editCheck || addCheck) ? 'button--notActive' : ''}`} 
                      disabled={(quantity <= allGuests.length || editCheck || addCheck) ? true : false} 
                      onClick={() => {
                        setEditCheck(false);
                        setAddCheck(true);
                    }}>+ add guest</button>
                  </div>

                : false}

                <div className="guestBlock__addBox">

                  {quantity ?
                    <div className="peopleIcons">
                      {availableGuests.map((element, index) => {
                        return <div className={`peopleIcons__box ${element ? 'active' : ''}`} key={'people-' + index} />
                      })}
                    </div>
                  : false}

                </div>

              </div>

            </div>


            {/* 
            <Order 
              title='Your order' 
              data={[
                {
                  info: 'Main Guest',
                  title: '€ 10.00 x 3 night x 1 guest',
                  value: '€ 30.00'
                },
                {
                  title: 'VAT included',
                  value: '€ 6.3'
                },
                {
                  title: 'Total to pay',
                  value: '€ 30'
                }
              ]}
            /> 
            */}


            <div className="step__button">
              <NavLink className="button button--tertiary" to="/step-contact-information">back</NavLink>
              <NavLink className="button" to="/step-extra-services">next</NavLink>
            </div>
            
          </div>

        </div>
      </section>

      <ModalConfirmation 
        confirmation={confirmation}
        setConfirmation={setConfirmation}
        setConfirmationDelete={setConfirmationDelete}
      />

      <ModalDone
        title={'Data changed'} 
        activeDone={activeSuccess}
        setActiveDone={setActiveSuccess}
      />

    </>
  );
}

export default StepGuestDetails;
