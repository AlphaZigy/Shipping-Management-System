import * as React from 'react';
import { 
  BsBookmarkStarFill, 
  BsCart4, 
  BsCashCoin, 
  BsChevronRight, 
  BsXLg, 
  BsBox2Fill,   
} from "react-icons/bs";

import Service from '../components/Service';
import { Helmet } from 'react-helmet-async';
import Banner from '../components/Banner';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CreditModal from '../components/CreditModal';
import { services } from '../constants';
import ApprovalIcon from '@mui/icons-material/Approval';
import { BiLockAlt, BiMapPin, BiSolidTruck } from 'react-icons/bi';


const Home = () => {
  const [showModal, setShowModal] = React.useState(false);
  const [applied, setApplied] = React.useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);
  const handleApply = () => setApplied(true);

  return (
    <>
      <Helmet>
        <title>Home - Prince Shipping</title>
      </Helmet>
      <section className="home">
        <Banner />
        <div className="container my-5">
         
          <div className="features">
            <h2 className="section-title text-center mb-4">
                Where Your Cargo Feels Like Royalty
            </h2>

            <div className="about-ps" style={{textAlign: 'justify'}}>
              Founded in 2019, Prince Shipping has grown from a small local courier into a trusted regional logistics partner, combining hands-on expertise with an intuitive digital platform to make shipping effortless, transparent, and secure. From our central hub, we deliver parcels and bulk freight across cities and borders on time, every time, while offering real-time tracking and clear pricing through our online portal. Whether you’re booking a single package or arranging a custom logistics plan for high-volume shipments, our team designs routes and schedules to fit your needs, backed by climate-controlled handling, dedicated customer support, and seamless PayNow payment integration. At Prince Shipping, we’re more than a delivery service—we’re your logistics partner, committed to handling the details so you can focus on what matters most.
            </div>
            <div className="row mt-4">
              <div className="col-lg-4 mb-4">
                <motion.div className="feature-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
                  <div className="icon">
                    <BiSolidTruck />
                  </div>
                  <h4>Fast, Reliable Delivery</h4>
                  <p className="mb-0">
                      Your parcels arrive exactly when and where expected.
                  </p>
                </motion.div>
              </div>
              <div className="col-lg-4 mb-4">
                <motion.div className="feature-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }}>
                  <div className="icon">
                    <BiMapPin />
                  </div>
                  <h4>Live, Transparent Tracking</h4>
                  <p className="mb-0">
                    Monitor every shipment in real time, end-to-end.
                  </p>
                </motion.div>
              </div>
              <div className="col-lg-4 mb-4">
                <motion.div className="feature-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.8 }}>
                  <div className="icon">
                    <BiLockAlt />
                  </div>
                  <h4>Secure, Custom Logistics</h4>
                  <p className="mb-0">
                    Tailored plans with climate-controlled handling.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white">
          <div className="container py-5">
            <div className="ps-title mb-5">
                <h2 className="mb-0">Our Shipping Solutions</h2>
                <p className="mb-0">From Doorstep to Destination</p>
            </div>

            <div className="row" id='services'>
              {services.map((service) => (
                  <div key={service._id} className="col-lg-3 mb-3">
                    <Service service={service} />
                  </div>
              ))}
            </div>
          </div>
        </div>

       
       
      </section>
    </>
  );
};

export default Home;
