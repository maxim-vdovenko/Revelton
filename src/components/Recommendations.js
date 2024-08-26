import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import 'swiper/css';

import slider1 from '../img/recommendations/img-1.png';
import slider2 from '../img/recommendations/img-2.png';
import slider3 from '../img/recommendations/img-3.png';

const Recommendations = ({...props}) => {
  const [swiper, setSwiper] = useState(0);
  const [swiperIndex, setSwiperIndex] = useState('first');

  return (
    <Swiper
      className="recommendations__slider"
      autoHeight={true}
      slidesPerView={3}
      navigation={{
        prevEl: '.recommendations__slider-prev',
        nextEl: '.recommendations__slider-next',
      }}
      onSlideChange={() => {
        const quantity = swiper.slides.length - 2;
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
        <div className="recommendations__slider-block">
          <NavLink className="recommendations__slider-cont" to="/">
            <picture className="recommendations__slider-img">
              <img src={slider1} alt="images" />
              <span>Restaurants</span>
            </picture>
          </NavLink>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="recommendations__slider-block">
          <NavLink className="recommendations__slider-cont" to="/">
            <picture className="recommendations__slider-img">
              <img src={slider2} alt="images" />
              <span>Museums</span>
            </picture>
          </NavLink>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="recommendations__slider-block">
          <NavLink className="recommendations__slider-cont" to="/">
            <picture className="recommendations__slider-img">
              <img src={slider3} alt="images" />
              <span>With kids</span>
            </picture>
          </NavLink>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="recommendations__slider-block">
          <NavLink className="recommendations__slider-cont" to="/">
            <picture className="recommendations__slider-img">
              <img src={slider1} alt="images" />
              <span>Restaurants</span>
            </picture>
          </NavLink>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="recommendations__slider-block">
          <NavLink className="recommendations__slider-cont" to="/">
            <picture className="recommendations__slider-img">
              <img src={slider2} alt="images" />
              <span>Museums</span>
            </picture>
          </NavLink>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="recommendations__slider-block">
          <NavLink className="recommendations__slider-cont" to="/">
            <picture className="recommendations__slider-img">
              <img src={slider3} alt="images" />
              <span>With kids</span>
            </picture>
          </NavLink>
        </div>
      </SwiperSlide>

      <div className={`recommendations__slider-prev ${swiperIndex === 'first' ? '' : 'active'}`} onClick={() => swiper.slidePrev()} />
      <div className={`recommendations__slider-next ${swiperIndex === 'last' ? '' : 'active'}`} onClick={() => swiper.slideNext()} />

    </Swiper> 
  )
} 

export default Recommendations;
