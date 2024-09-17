import React, { useState, useEffect } from 'react';
import { InputMask, useMask } from '@react-input/mask';
import Select from 'react-select'

const Field = ({...props}) => {
  const [error, setError] = useState(false);
  const [validMask, setValidMask] = useState(false);
  const [valid, setValid] = useState(false);

  const [valueMask, setValueMask] = useState('');
  const [inputMask, setInputMask] = useState('');
  const [value, setValue] = useState('');


  useEffect(() => {
    if (!props.setValue) return;
    props.setValue(value);
  }, [value]);

  useEffect(() => {
    if (validMask && error) props.setValue('');
  }, [error]);


  const inputRef = useMask({ mask: props.mask, replacement: props.replacement, onMask: e => {
    setValueMask(e.detail.value);
    setInputMask(e.detail.input);
    setValidMask(e.detail.isValid);

    if (!props.setValue) return;

    if (props.phoneInf) {
      if (e.detail.isValid) props.setValue(e.detail.input);
      else props.setValue('');
      return;
    } 

    if (props.dateInf) {
      if (e.detail.isValid) {
        const dateVal = (e.detail.value).replace(/\//gi, '-');
        props.setValue(dateVal);
      } else {
        props.setValue('');
      }
      return;
    }

    if (e.detail.isValid) props.setValue(e.detail.value);
    else props.setValue('');

  } });

  function validTextFn({target: {value}}) {
    setValue(value);
   
    if (!props.required) return;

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
            if (!props.required) return;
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
      <span className="input-field__title">{props.title}{props.required ? <sup>*</sup> : false}</span>
      <div className="input-field__block">

        <Select 
          // defaultMenuIsOpen
          // openOnFocus={true}
          // autofocus={true}
          // menuIsOpen
          isClearable={true}
          className="input-field__select" 
          classNamePrefix="input-field"
          placeholder={props.placeholder} 
          options={props.options} 
          onChange={(e) => props.setValue(e ? e.label : null)}
        />

        {/* <div className="input-field__clean input-field__clean--select" /> */}
      
      </div>
    </div> 
  )
}

export { Field, SelectField };
