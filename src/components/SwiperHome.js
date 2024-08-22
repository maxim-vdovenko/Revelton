import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import 'swiper/css';

import slider1 from '../img/home-slider/slider.png';

const SwiperHome = ({...props}) => {
  const [swiper, setSwiper] = useState(0);
  const [swiperIndex, setSwiperIndex] = useState('first');

  return (
    <Swiper
      className="home__slider"
      autoHeight={true}
      navigation={{
        prevEl: '.home__slider-prev',
        nextEl: '.home__slider-next',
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
        <div className="home__slider-block">
          <div className="home__slider-cont">
            <picture className="home__slider-img"><img src={slider1} alt="images" /></picture>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="home__slider-block">
          <div className="home__slider-cont">
            <picture className="home__slider-img"><img src={slider1} alt="images" /></picture>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="home__slider-block">
          <div className="home__slider-cont">
            <picture className="home__slider-img"><img src={slider1} alt="images" /></picture>
          </div>
        </div>
      </SwiperSlide>

      <div className={`home__slider-prev ${swiperIndex === 'first' ? '' : 'active'}`} onClick={() => swiper.slidePrev()} />
      <div className={`home__slider-next ${swiperIndex === 'last' ? '' : 'active'}`} onClick={() => swiper.slideNext()} />

    </Swiper> 
  )
} 

export default SwiperHome;
