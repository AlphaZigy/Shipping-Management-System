import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { FaMessage } from "react-icons/fa6";

const Contact = () => {
  return (
    <>
    <Helmet>
      <title>Contact - OmniContact Phone Store</title>
    </Helmet>
      <div className="container my-5">
        <div className="row">
          <div className="col-lg-9 mx-auto">
            <div className="contact">
              <p className="mb-4">Need to enquire about any other products/brands not showing on this site? Kindly fill the form or contact us on the following details:</p>
                <div className="row mb-4">
                  <div className="col-lg-6 mb-3">
                    <div className="cont text-center">
                      Email: 
                      <Link className="text-white" to="mailto: enquiries@store.omnicontact.biz"> enquiries@store.omnicontact.biz</Link>
                    </div>
                  </div>

                  <div className="col-lg-6 mb-3">
                    <div className="cont text-center">
                      Telephone: 
                      <Link className="text-white" to="tel: +263 77 2792 650"> +263 77 2792 650</Link>
                    </div>
                  </div>
                </div>
              <form action="#" autoComplete='off'>
                <div className="row">
                  <div className="col-12 mb-3">
                    <div className="form-group">
                      <label htmlFor="name">Your Name:</label>
                      <input 
                      type="text" 
                      className="form-control" 
                      name="name" 
                      placeholder="Enter your name" />
                    </div>
                  </div>

                  <div className="col-6 mb-3">
                    <div className="form-group">
                      <label htmlFor="email">Your Email:</label>
                      <input 
                      type="email" 
                      className="form-control" 
                      name="email" 
                      placeholder="Enter your email" />
                    </div>
                  </div>

                  <div className="col-6 mb-3">
                    <div className="form-group">
                      <label htmlFor="phone">Your Phone Number:</label>
                      <input 
                      type="tel" 
                      className="form-control" 
                      name="phone" 
                      placeholder="Enter your phone number" />
                    </div>
                  </div>

                  <div className="col-12 mb-3">
                    <div className="form-group">
                      <label htmlFor="message">Your Message:</label>
                        <textarea 
                        className="form-control"
                        name="message"
                        placeholder="Enter your message"
                        rows="4"></textarea>
                    </div>
                  </div>

                  <div className="text-center">
                    <button type="submit" className="store"><FaMessage/> Submit</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact
