import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import 'swiper/css';

import noPhoto from '../images/no-photo.svg';

const SwiperHome = ({...props}) => {
  const [swiper, setSwiper] = useState(0);
  const [swiperIndex, setSwiperIndex] = useState('first');

  const swiperSlideBlock = (img, addClass) => {
    return (
      <SwiperSlide>
        <div className="home__slider-block">
          <div className="home__slider-cont">
            <picture className={`home__slider-img ${addClass}`}><img src={img} alt="images" /></picture>
          </div>
        </div>
      </SwiperSlide>
    )
  }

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

      {props.images.length ?
        props.images.map(img => swiperSlideBlock(img, ''))
      : 
        swiperSlideBlock(noPhoto, 'home__slider-img--noPhoto')
      }

      {props.images.length > 1 ? 
        <>
          <div className={`home__slider-prev ${swiperIndex === 'first' ? '' : 'active'}`} onClick={() => swiper.slidePrev()} />
          <div className={`home__slider-next ${swiperIndex === 'last' ? '' : 'active'}`} onClick={() => swiper.slideNext()} />
        </>
      : false}

    </Swiper> 
  )
} 

export default SwiperHome;
