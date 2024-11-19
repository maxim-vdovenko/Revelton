import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';

import img1 from '../img/recommendations/img-1.png';
import img2 from '../img/recommendations/img-3.png';
import img3 from '../img/recommendations/img-5.png';

const Recommendations = ({...props}) => {
  const [openText, setOpenText] = useState(false);
  const [textHeight, setTextHeight] = useState(0);

  return (
    <>
      <Header language={props.language} setLanguage={props.setLanguage} />
      
      <section className="titleWrapper">

        <div className="container">

          <div className="titleWrapper__block">
            <h1>Recommendations from Revelton</h1>
          </div>
          
        </div>

      </section>  

      <section className="recommendations-section">

        <div className="container">

          <div className="navigation-menu">
            <ul className="navigation-menu__list">
              <li><span>Restaurants <b>4</b></span></li>
              <li className="active"><span>Museums <b>3</b></span></li>
              <li><span>With kids <b>2</b></span></li>
              <li><span>Hidden gems <b>4</b></span></li>
              <li><span>SPA <b>1</b></span></li>
            </ul>
          </div>

          <div className="recommendations-block">

            <div className="recommendations-block__box">

              <div className="recommendations-cont">

                <div className="recommendations-cont__img"><img src={img1} alt="img" /></div>

                <div className="recommendations-cont__head">

                  <div className="recommendations-cont__head-unit">
                    <span className="recommendations-cont__title">Museum of Glass Moser</span>
                  </div>

                  <div className="recommendations-cont__head-unit">
                    <span className="recommendations-cont__price">from €4</span>
                    <span className="recommendations-cont__info">discount on tickets for guests</span>
                  </div>

                </div>

                <div className="recommendations-cont__text">
                  <p>Moser crystal glass is famous for its excellent quality and is known throughout the world as «royal glass». In the museum, you can see with your own eyes how the famous glass is made, and also buy one of them as a souvenir!</p>
                </div>

                <div className={`recommendations-cont__text recommendations-cont__text--see ${openText ? 'open' : ''}`} style={{height: textHeight + 'px'}}>
                  <div className="recommendations-cont__text-cont">
                    <p>✔️ Moreover, as a guest of Revelton Aparthotel in Karlovy Vary, you’re entitled to an exclusive discount on tickets to the Moser Glassworks & Museum.</p>
                    <p>How to get your discount: It’s simple! Show your booking confirmation at the museum’s ticket counter and get a ticket discount.</p>
                    <p>We recommend booking your museum tickets in advance.You can book your tickets through the following options:</p> 
                    <p>+420 353 416 242</p>
                    <p><a href='#'>museum@moser.com</a></p>
                  </div>
                </div>

                <div className="recommendations-cont__details">
                  <span className={`detailsButt ${openText ? 'active' : ''}`} onClick={e => {
                    const h = e.currentTarget.closest('.recommendations-cont').querySelector('.recommendations-cont__text-cont').offsetHeight;
                    setTextHeight(!openText ? h : 0);
                    setOpenText(!openText);
                  }}>See details</span>
                </div>

                <div className="recommendations-cont__body">

                  <div className="recommendations-cont__body-unit">
                    <a className="link" href="/">Route</a>
                  </div>

                  <div className="recommendations-cont__body-unit">
                    <a className="button" href="/">Go to website</a>
                  </div>

                </div>

              </div>

            </div>

            <div className="recommendations-block__box">

              <div className="recommendations-cont">

                <div className="recommendations-cont__img"><img src={img2} alt="img" /></div>

                <div className="recommendations-cont__head">

                  <div className="recommendations-cont__head-unit">
                    <span className="recommendations-cont__title">Fatamorgana Museum</span>
                  </div>

                  <div className="recommendations-cont__head-unit">
                    <span className="recommendations-cont__price">Free</span>
                    <span className="recommendations-cont__info">for our guests</span>
                  </div>

                </div>

                <div className="recommendations-cont__text">
                  <p>In this museum you can not only watch but also become a part of the exposition yourself!</p>
                  <p>❗ The museum is located on the 1st floor.Our guests can visit it for free! 🤩</p>
                </div>

                <div className="recommendations-cont__body">

                  <div className="recommendations-cont__body-unit">
                    <a className="link" href="/">Route</a>
                  </div>

                  <div className="recommendations-cont__body-unit">
                    <a className="button" href="/">Go to website</a>
                  </div>

                </div>

              </div>

            </div>

            <div className="recommendations-block__box">

              <div className="recommendations-cont">

                <div className="recommendations-cont__img"><img src={img3} alt="img" /></div>

                <div className="recommendations-cont__head">

                  <div className="recommendations-cont__head-unit">
                    <span className="recommendations-cont__title">Jan Becher Museum</span>
                  </div>

                  <div className="recommendations-cont__head-unit">
                    <span className="recommendations-cont__price">from €4</span>
                    <span className="recommendations-cont__info">discount on tickets for guests</span>
                  </div>

                </div>

                <div className="recommendations-cont__text">
                  <p>Becherovka is a bittersweet herbal liquor that has been produced in Karlovy Vary for over two hundred years. Until now, the recipe for this liquor is kept in the strictest confidence, but in the museum, you can get to know the history of the drink and taste several of its types.</p>
                </div>

                <div className="recommendations-cont__body">

                  <div className="recommendations-cont__body-unit">
                    <a className="link" href="/">Route</a>
                  </div>

                  <div className="recommendations-cont__body-unit">
                    <a className="button" href="/">Go to website</a>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Recommendations;