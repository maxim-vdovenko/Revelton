import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import 'swiper/css';

import Header from '../components/Header';

import slider1 from '../img/home-slider/slider.png';


const Main = () => {
  const [swiper, setSwiper] = useState(0);
  const [swiperIndex, setSwiperIndex] = useState('first');

  return (
    <>
      <Header />
      
      <section className="home">

        <div className="container">

          <div className="home__cont">

            <div className="home__cont-slider">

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

            </div>

            <div className="home__cont-content">

              <div className="home__top">

                <div className="home__top-left">
                  <span className="home__info">Revelton Studios Frantiskovy Lazne. Studio Vogue for 3</span> 
                </div>

                <div className="home__top-right">
                  <span className="button button--tertiary">Manage your stay</span>
                </div>

              </div>

              <div className="home__time">

                <div className="home__time-start">
                  <div className="home__time-value"><span>Tue 21 Nov</span><b>14:00</b></div>
                  <span className="home__time-title">Check-in</span>
                </div>

                <div className="home__time-end">
                  <div className="home__time-value"><span>Wed 22 Nov</span><b>12:00</b></div>
                  <span className="home__time-title">Check-out</span>
                </div>

              </div>

            </div>

            <div className="home__cont-bottom">

              <div className="home__address">
                <p>Ruská 433/6, 351 01Františkovy Lázně, Česká Republika, <b>Floor 1, Apartment 112</b></p>
                <div className="home__copy" />
              </div>

              <div className="home__bottom">

                <div className="home__bottom-left">

                  <div className="home__code">
                    <p>Code to open Apartment door</p><b>09456</b>
                    <div className="home__copy" />
                  </div>

                  <div className="home__wifi">
                    <p>Wi-Fi <br /> Revelton 112</p><b>5658111583</b>
                    <div className="home__copy" />
                  </div>

                </div>

                <div className="home__bottom-right">

                  <div className="home__informer">
                    <span>How to check-in</span>
                    <div className="home__informer-play" />
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>




      <section className="extraServices">

        <div className="container">

        </div>

      </section>





    </>
  );
}

export default Main;