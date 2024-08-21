import React, { useState, useEffect, useInsertionEffect } from 'react';
import { InputMask } from '@react-input/mask';

const Field = ({...props}) => {
  // const [val, setVal] = useState('');

  // function validation({target: {value}}) {
  //   const re = /^(\d)*[.]?([\d])*$/;
  //   if (re.test(value)) setVal(value);
  // }


  return (
    <div className="input-field">
      <span className="input-field__title">{props.title}{props.required ? <sup>*</sup> : false}</span>
      <div className="input-field__block">
        {/* <input className="input-field__value" type={props.type} placeholder={props.placeholder} value={val} onChange={validation} /> */}

        <InputMask className="input-field__value" separate={false} mask={props.mask} replacement={props.replacement} />
        
        <div className="input-field__clean" onClick={() => {

        }} />
      </div>
    </div> 
  )
} 

export { Field };
