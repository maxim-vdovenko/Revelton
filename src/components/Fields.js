import React, { useState, useEffect, useInsertionEffect } from 'react';
import { InputMask, useMask } from '@react-input/mask';
import Select from 'react-select'

const Field = ({...props}) => {
  const [error, setError] = useState(false);
  const [validMask, setValidMask] = useState(false);
  const [valid, setValid] = useState(false);

  const [valueMask, setValueMask] = useState('');
  const [value, setValue] = useState('');


  // useEffect(() => {

  //   console.log(valueMask)
  // }, [valueMask])

  const inputRef = useMask({ mask: props.mask, replacement: props.replacement, onMask: e => {
    setValueMask(e.detail.value)
    setValidMask(e.detail.isValid);
  } });

  function validTextFn({target: {value}}) {
    setValue(value);
    if (value !== '') {
      setError(false);
    } else {
      setError(true);
    }
  } 

  return (
    <div className={`input-field ${error ? 'error' : ''}`}>
      <span className="input-field__title">{props.title}{props.required ? <sup>*</sup> : false}</span>
      <div className="input-field__block">

        {props.mask ? 
          <input ref={inputRef} className="input-field__value" placeholder={props.placeholder} value={valueMask} 
            onBlur={() => setError(validMask ? false : true)} 
            onKeyUp={() => setTimeout(() => error && validMask ? setError(false) : false, 100)}
          />
        : 
          <input type="text" className="input-field__value" placeholder={props.placeholder} value={value} 
            onBlur={validTextFn} 
            onChange={validTextFn}
          />
        }
        
        {valueMask ? 
          <div className="input-field__clean" onClick={() => {
            setValueMask('');
            setError(true);
          }} />
        : false}

        {value ? 
          <div className="input-field__clean" onClick={() => {
            setValue('');
            setError(true);
          }} />
        : false}

      </div>

      {error ? <span className="input-field__error">Invalid input parameters</span> : false}
    </div> 
  )
} 

const SelectField = ({...props}) => {

  return (
    <div className="input-field">
      <span className="input-field__title">Citizenship<sup>*</sup></span>
      <div className="input-field__block">

        <Select 
          // defaultMenuIsOpen
          // openOnFocus={true}
          // autofocus={true}
          // menuIsOpen
          isClearable={true}
          className="input-field__select" 
          classNamePrefix="input-field"
          placeholder="Country" 
          options={props.options} 
        />

        {/* <div className="input-field__clean input-field__clean--select" /> */}
      
      </div>
    </div> 
  )
}

export { Field, SelectField };
