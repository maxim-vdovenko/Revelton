import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import 'swiper/css';

import slider1 from '../img/change-category/img-1.png';
import slider2 from '../img/change-category/img-2.png';

const Availability = ({...props}) => {
  const [swiper, setSwiper] = useState(0);
  const [swiperIndex, setSwiperIndex] = useState('first');

  const [selected, setSelected] = useState(false);
  const [openText, setOpenText] = useState(false);
  const [textHeight, setTextHeight] = useState(0);

  return (
    <div className={`availability ${props.selected ? 'selected' : ''}`}>

      <Swiper
        className="availability__slider"
        autoHeight={true}
        navigation={{
          prevEl: '.availability__slider-prev',
          nextEl: '.availability__slider-next',
        }}
        onSlideChange={() => {
          const quantity = swiper.slides.length;
          const index = swiper.activeIndex;

          if (index === 0) setSwiperIndex('first')
          else if (index === quantity - 1) setSwiperIndex('last')
          else setSwiperIndex('')
        }}
        onSwiper={swip => setSwiper(swip)}
        effect={'slide'}
        modules={[Scrollbar]}
      >

        <SwiperSlide>
          <div className="availability__slider-block">
            <div className="availability__slider-cont">
              <picture className="availability__slider-img"><img src={slider1} alt="images" /></picture>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="availability__slider-block">
            <div className="availability__slider-cont">
              <picture className="availability__slider-img"><img src={slider2} alt="images" /></picture>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="availability__slider-block">
            <div className="availability__slider-cont">
              <picture className="availability__slider-img"><img src={slider1} alt="images" /></picture>
            </div>
          </div>
        </SwiperSlide>

        <div className={`availability__slider-prev ${swiperIndex === 'first' ? '' : 'active'}`} onClick={() => swiper.slidePrev()} />
        <div className={`availability__slider-next ${swiperIndex === 'last' ? '' : 'active'}`} onClick={() => swiper.slideNext()} />

      </Swiper> 

      <span className="availability__address">{props.address}</span>

      <div className="availability__info">
        <div className="availability__info-box availability__info-box--sizes"><span>40 m²</span></div>
        <div className="availability__info-box availability__info-box--tv"></div>
        <div className="availability__info-box availability__info-box--sofa"></div>
        <div className="availability__info-box availability__info-box--bath"></div>
      </div>

      <span className="availability__title">{props.title}</span>

      <div className="availability__price">
        <div className="availability__price-box">
          <b>{props.price}</b><span>per night</span>
        </div>

        <div className="peopleIcons">
          <div className="peopleIcons__box active" />
          <div className="peopleIcons__box" />
        </div>
      </div>

      <sapn className="availability__informer">Difference to pay <b>€ 20 per night</b></sapn>

      <div className={`availability__text ${openText ? 'open' : ''}`} style={{height: textHeight + 'px'}}>
        <div className="availability__text-cont">
          <p>Parking is located next to the hotel. Please note that the total price is calculated per parking spot for the entire duration of your stay. If you require parking for fewer nights, feel free to reach out to us in the chat</p>
        </div>
      </div>



      <div className="availability__body">
        <div className="availability__body-unit">
          <span className={`detailsButt ${openText ? 'active' : ''}`} onClick={(e) => {
            const h = e.currentTarget.closest('.availability').querySelector('.availability__text-cont').offsetHeight;
            setTextHeight(!openText ? h : 0);
            setOpenText(!openText);
          }}>See details</span>

        </div>

        <div className="availability__body-unit">
          <span className={`button ${selected ? 'button--tertiary' : 'button--secondary'}`} onClick={() => {
            setSelected(!selected);
          }}>book now</span>
        </div>
      </div> 
    </div>



  )
} 

export default Availability;
