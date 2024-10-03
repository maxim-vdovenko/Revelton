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
        <div className="popup__buttonDone">
          <button className="button button--tertiary" onClick={() => props.setActiveDone(false)}>Ok</button>
        </div>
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

const ModalParking = ({...props}) => {
  return (
    <div className={`popup`}>
      <div className="popup__block">

        <button className="popup__close" />
        <span className="popup__title">Parking</span>

        <div className="popup__content">
          <p>Parking is located next to the hotel. Please note that the total price is calculated per parking spot for the entire duration of your stay. If you require parking for fewer nights, feel free to reach out to us in the chat</p>
        </div>

        <div className="popup__button">
          <button className="button button--tertiary">back</button>
          <button className="button button--secondary">Order now</button>
        </div>

      </div> 
    </div> 
  )
}

const ModalPet = ({...props}) => {
  return (
    <div className={`popup`}>
      <div className="popup__block">

        <button className="popup__close" />
        <span className="popup__title">Pet accommodation</span>

        <div className="popup__content">
          <p>Pets are welcome to stay with us! <br /> Planning to bring your furry friend along? To request the pet accommodation, please tell us a bit more about your pet, and we'll do our best to accommodate both of you</p>
          <p>Please, tell us more about your pet (breed, size)</p>
        </div>

        <div className="popup__field">
          <textarea className="popup__field-textarea" placeholder="Your text" />
        </div>

        <div className="popup__button">
          <button className="button button--tertiary">back</button>
          <button className="button button--secondary">Order now</button>
        </div>

      </div> 
    </div> 
  )
}

const ModalBuffet = ({...props}) => {
  return (
    <div className={`popup`}>
      <div className="popup__block">

        <button className="popup__close" />
        <span className="popup__title">Buffet breakfast</span>

        <div className="popup__content">
          <p>Served daily from 7:00 to 10:00.</p>

          <ul className="popup__content-buffet">
            <li>Breakfast includes</li>
            <li>🥪 cold cuts,</li>
            <li>🍳 hot dishes,</li>
            <li>☕️ coffee and tea to get energy for a day ahead.</li>
          </ul>

          <p>❗️Note, that the cost is not included in the accommodation rate and is charged separately.</p>
        </div>

        <div className="popup__button">
          <button className="button button--tertiary">back</button>
          <button className="button button--secondary">Order now</button>
        </div>

      </div> 
    </div> 
  )
}

const ModalSuccess = ({...props}) => {
  return (
    <div className={`popup popup--info`}>
      <div className="popup__block">

        <div className="step__checkIcon" />

        <div className="titleBlock">
          <h2>Success!</h2>
          <p>Your changes have been successfully saved</p>
          <p>If you have any questions or need assistance, please contact our support team</p>
        </div>

        <div className="step__button step__button--narrow">
          <NavLink className="button" to="/">Back to My stay</NavLink>
        </div>

      </div> 
    </div> 
  )
}

const ModalConfirmation = ({...props}) => {
  return (
    <div className={`popup popup--small ${props.confirmation ? 'active' : ''}`}>
      <div className="popup__block">

        <div className="titleBlock">
          <p>Are you sure you want to remove this guest?</p>
        </div>

        <div className="popup__button">
          <button className="button button--secondary" onClick={() => {
            props.setConfirmationDelete(true);
            props.setConfirmation(false);
          }}>Confirm</button>
          <button className="button" onClick={() => props.setConfirmation(false)}>Cancel</button>
        </div>

      </div> 
    </div> 
  )
}

export { ModalManageStay, ModalDone, ModalVideo, ModalParking, ModalPet, ModalBuffet, ModalSuccess, ModalConfirmation };
