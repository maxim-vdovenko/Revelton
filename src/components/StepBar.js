import React, { useState, useEffect, useInsertionEffect } from 'react';

const StepBar = ({barPrev, barCurrent}) => {
  const [width, setWidth] = useState(barPrev);

  // useLayoutEffect(() => {

  //   console.log('useLayoutEffect - ', barPrev + ' - ' + barCurrent)

  //   setWidth(barPrev)
  // }, []);



  useEffect(() => {

   // console.log('useEffect')

    // console.log('useEffect - ', barPrev + ' - ' + barCurrent)

    setWidth(barCurrent)
  }, []);

  useInsertionEffect(() => {
    
    // setWidth(barPrev)
    // console.log('useInsertionEffect')
  });



  return (
    <div className="step__bar">
      <div className="step__bar-slider" style={{width: width + '%'}} />
    </div>
  ) 
} 

export default StepBar;
