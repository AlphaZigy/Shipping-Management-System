import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import bannerImgOne from '../assets/banner.png';
import bannerImgTwo from '../assets/banner1.png';
import bannerImgThree from '../assets/banner2.png';
import { BsCartCheckFill } from "react-icons/bs";


class Banner extends React.Component {
  render() {
    const settings = {
      dots: false,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      arrows: false,
    };

    return (
      <Slider {...settings}>
        <div>
          <div className="silde">
            <img src={bannerImgOne} alt="Slide 1" className="img-fluid" />
            <div className="slide-content">
              <h3 className="w-75">Get upto  8% Discount on your first purchase!</h3>
              <p>Description of Slide 1</p>
              <button className="btn-omni"><BsCartCheckFill/> Get Offer</button>
            </div>
          </div>
        </div>
        <div>
          <div className="silde">
            <img src={bannerImgTwo} alt="Slide 1" className="img-fluid" />
            <div className="slide-content">
              <h3 className="w-75">Get upto  8% Discount on your first purchase!</h3>
              <p>Description of Slide 1</p>
              <button className="btn-omni"><BsCartCheckFill/> Get Offer</button>
            </div>
          </div>
        </div>
        <div>
          <div className="silde">
            <img src={bannerImgThree} alt="Slide 1" className="img-fluid" />
            <div className="slide-content">
              <h3 className="w-75">Get upto  8% Discount on your first purchase!</h3>
              <p>Description of Slide 1</p>
              <button className="btn-omni"><BsCartCheckFill/> Get Offer</button>
            </div>
          </div>
        </div>
      </Slider>
    );
  }
}

export default Banner;
