import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const ModalManageStay = ({...props}) => {
 
  return (
    <div className={`popup ${props.activeManageStay ? 'active' : ''}`} onClick={() => props.setActiveManageStay(false)}>

      <div className="popup__block" onClick={e => e.stopPropagation()}>

        <button className="popup__close" onClick={() => props.setActiveManageStay(false)} />

        <span className="popup__title">Manage your stay</span>
     
        <div className="popup__manage">

          <NavLink className="popup__manage-box popup__manage-box--reservation" to="/reservation-details"> 
            <span>Reservation details</span>
          </NavLink>

          <NavLink className="popup__manage-box popup__manage-box--dates" to="/change-dates"> 
            <span>Change dates</span>
          </NavLink>

          <NavLink className="popup__manage-box popup__manage-box--category" to="/change-category"> 
            <span>Change category</span>
          </NavLink>

          <div className="popup__manage-box popup__manage-box--add">
            <span>Add a guest</span>
          </div>

          <div className="popup__manage-box popup__manage-box--cancel">
            <span>Cancel reservation</span>
          </div>

        </div>

      </div>

    </div>  
  )
}

const ModalDone = ({...props}) => {

  return (
    <div className={`popup popup--done ${props.activeDone ? 'active' : ''}`} onClick={() => props.setActiveDone(false)}>
      <div className="popup__block" onClick={e => e.stopPropagation()}>
        <div className="popup__iconInf"><span>{props.title}</span></div>
        <button className="button button--tertiary" onClick={() => props.setActiveDone(false)}>Ok</button>
      </div>
    </div> 
  )
}

export { ModalManageStay, ModalDone };
