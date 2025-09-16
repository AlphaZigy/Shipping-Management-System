import React from 'react';
import { BsEyeFill, BsPlayFill } from "react-icons/bs";
import { Link } from 'react-router-dom'

const calculateRating = (rating) => {

  const stars = [];
  for (let i = 0; i < Math.floor(rating); i++) {
    stars.push(<span key={i} className="star">&#9733;</span>);
  }
  return stars;
};

const Service = ({service}) => {

  const serviceRating = 4.5;

  return (
    <>
      <div className="product-card">
        <div className="product-img">
          <img src={service.img} alt="Product Image" />
        </div>
        <div className="product-details">
          <h4 className="mb-0 text-truncate">{service.serviceName}</h4>
          <p className="mb-4">{service.des}</p>
         

          <Link to={`/service/${service._id}/${service.serviceName}`} className="view">
            <BsPlayFill/> Get Started
          </Link>
        </div>
        
      </div>
    </>
  );
};

export default Service;
