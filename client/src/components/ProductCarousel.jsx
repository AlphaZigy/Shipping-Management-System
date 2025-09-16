import React from 'react';
import { Link } from 'react-router-dom';
import ReactStars from 'react-rating-stars-component'
import { FaHeart  } from 'react-icons/fa6';

function ProductCarousel ({columnSize}) {
  return (
    <>
      <div className={columnSize}>
        <div className="card product">
          <img src="" className="card-img-top product-img" alt="Product" height={250} width={'100%'} />
          <div className="product-tag">New!</div>
          <div className="wish"><FaHeart/></div>
          <div className="card-body">
            <h5 className="card-title mb-0">
              <Link to="/product/124/smartphone">Smart Phone</Link>
            </h5>
            <ReactStars
              count={5}
              size={18}
              value={3}
              edit={false}
              activeColor="#ffd700"
            />
            <div className="d-flex justify-content-between mb-0 mt-2">
              <div>Now: <strong>$350.00</strong></div>
              <div className="old text-end">Was: $400</div>
            </div>

            
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCarousel;
