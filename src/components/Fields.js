import React, { useState, useEffect, useInsertionEffect } from 'react';
import { InputMask, useMask } from '@react-input/mask';

const Field = ({...props}) => {
  const [detail, setDetail] = useState('');


  const inputRef = useMask({ mask: '+0 (___) ___-__-__', replacement: { _: /\d/ }  });

  // function validation({target: {value}}) {
  //   const re = /^(\d)*[.]?([\d])*$/;
  //   if (re.test(value)) setVal(value);
  // }



  return (
    <div className="input-field">
      <span className="input-field__title">{props.title}{props.required ? <sup>*</sup> : false}</span>
      <div className="input-field__block">
        {/* <input className="input-field__value" type={props.type} placeholder={props.placeholder} value={val} onChange={validation} /> */}

        {/* <InputMask className="input-field__value" 
           mask="+0 (___) ___-__-__" replacement={{ _: /\d/ }} 
        /> */}


        { <input ref={inputRef} className="input-field__value" />}
        
        <div className="input-field__clean" onClick={() => {

        }} />
      </div>
    </div> 
  )
} 

export { Field };
