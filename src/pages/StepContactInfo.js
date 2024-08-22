import { useId, useState, useEffect } from 'react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';
import { Field, SelectField } from '../components/Fields';

import Header from '../components/Header';
import StepBar from '../components/StepBar';

const StepContactInfo = ({...props}) => {
  const server = props.props;
  const id = useId();
  const options = [
    { value: 'chocolate', label: 'Chocolate' },
    { value: 'strawberry', label: 'Strawberry' },
    { value: 'vanilla', label: 'Vanilla' }
  ];
  const typeTrip = ['business', 'holiday', 'staycation', 'remote work', 'family visit', 'other'];

  const [nextActive, setNextActive] = useState(true);




  const url = server + '/hotel/products/';

  useEffect(() => {

    console.log('useEffect ---------------------')

    // axios.post(url, {
    //   hotelName: 'ReveltonStudiosPrague1',
    // })
    // .then(function (response) {
    //   console.log(response);
    // })
    // .catch(function (error) {
    //   console.log(error);
    // });


    // axios({
    //   method: 'post',
    //   url: url,
    //   data: {
    //     hotelName: 'ReveltonStudiosPrague1',
    //   }
    // }).then(function (response) {
    //   console.log(response);
    // })
    // .catch(function (error) {
    //   console.log(error);
    // });

    // api();


  }, [])


  const api = async () => {
    // const answer = await axios.get(props.domain + `/public-api-get-exchange?pair=${pair}`);
    const docs = await axios(server + `/v3/api-docs`);
    console.log(docs)

    // if (answer.status === 200) {

    // }
  }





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

              <Field 
                title={'Name'}
                required={true}
                mask={false}
                placeholder={'First name'}
              />

              <Field 
                title={'Surname'}
                required={true}
                mask={false}
                placeholder={'Second name'}
              />

              <Field 
                title={'Phone number'}
                required={true}
                mask={'+1 (___) ___ __ __'}
                replacement={{ _: /\d/ }}
                placeholder={'+0 000 000 00 00'}
              />

              <Field 
                title={'Date of birth'}
                required={true}
                mask={'dd/mm/yyyy'}
                replacement={{ d: /\d/, m: /\d/, y: /\d/ }}
                placeholder={'00/00/0000'}
              />

              <SelectField 
                title={'Citizenship'}
                required={true}
                placeholder={'Country'}
                options={options} 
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
              />

              <Field 
                title={'City'}
                required={true}
                mask={false}
                placeholder={'City '}
              />

              <SelectField 
                title={'Country'}
                required={true}
                placeholder={'Country'}
                options={options} 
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
                   <input type="checkbox" id={idKey} />
                   <label htmlFor={idKey}>{element}</label>
                 </div>
              }): false}

            </div>

            <div className="subTitleBlock">
              <h3>Rules and agreements</h3>
              <span className="subTitleBlock__agreements">By proceeding with the check-in, you agree to our <NavLink to="/">Terms of Use</NavLink>, <NavLink to="/">Privacy Policy</NavLink> and <NavLink to="/">House Rules</NavLink></span>
            </div>
            
            <div className="step__button">
              {nextActive ? 
                <NavLink className="button" to="/step-guest-details">next</NavLink>
              : <span className="button button--disabled">next</span>
              }
            </div>
            
          </div>

        </div>
      </section>

    </>
  );
}

export default StepContactInfo;