import React from 'react';
import Service from '../components/Service';
import { services } from '../constants';
import { Helmet } from 'react-helmet-async';

const Services = () => (
  <>
    <Helmet>
      <title>Our Services – Prince Shipping</title>
    </Helmet>
    <div className="container py-5">
      <div className="ps-title mb-5">
        <h2 className="mb-0">Our Shipping Solutions</h2>
        <p className="mb-0">From Doorstep to Destination</p>
      </div>
      <div className="row" id="services">
        {services.map((service) => (
          <div key={service._id} className="col-lg-3 mb-3">
            <Service service={service} />
          </div>
        ))}
      </div>
    </div>
  </>
);

export default Services;