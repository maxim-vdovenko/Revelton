import React, { useId } from 'react';

const Order = ({...props}) => {
  const id = useId();

  return (
    <div className="orderBlock">
      <div className="orderBlock__title"><h2>{props.title}</h2></div>
      <div className="orderBlock__cont">

        {props.data ? 
          <div className="orderBlock__contWrapper">
            {
              props.data.map((element, index) => {return (
                <div className="orderBlock__box" key={`order-${index}-${id}`}>
                  {props.data.length - 1 !== index ?
                    <>
                      <p>{element.info ? <span>{element.info}</span> : ''}{element.title}</p>
                      <p>{element.value}</p>
                    </>
                  : 
                    <>
                      <b>{element.title}</b>
                      <b>{element.value}</b>
                    </>
                  }
                </div>
              )})
            }
          </div>
        : false}

      </div>
    </div>
  ) 
} 

export default Order;
