import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import ReactPlayer from 'react-player';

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

          <NavLink className="popup__manage-box popup__manage-box--add" to="/add-guest"> 
            <span>Add a guest</span>
          </NavLink>

          <NavLink className="popup__manage-box popup__manage-box--cancel" to="/cancel-reservation"> 
            <span>Cancel reservation</span>
          </NavLink>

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

const ModalVideo = ({...props}) => {

  return (
    <div className={`popup popup--video ${props.activeVideo ? 'active' : ''}`} onClick={() => props.setActiveVideo(false)}>
      <div className="popup__block" onClick={e => e.stopPropagation()}>
        <button className="popup__close" onClick={() => props.setActiveVideo(false)} />
     
        <span className="popup__title">{props.title}</span>

        <div className="popup__video">
          <ReactPlayer 
            url={props.activeVideo ? props.url : false} 
            playing={props.activeVideo ? true : false}
            width='100%'
            height='100%'
          />
        </div> 

        <div className="popup__buttonVideo">
          <a className="button button--quaternary" href={props.urlMap} target="_blank" rel="noreferrer">open instruction</a>
          <a className="button button--quaternary" href={props.url} target="_blank" rel="noreferrer">watch video</a>
          <button className="button button--tertiary" onClick={() => {
            props.setActiveVideo(false);
          }}>back</button>
        </div> 

      </div>
    </div> 
  )
}

export { ModalManageStay, ModalDone, ModalVideo };
