import React from 'react'
import Marquee from 'react-fast-marquee'

const Promo = () => {
  return (
    <div style={{ borderBottom: '2px solid #33424F' }} className="ps-promo">
      <div className="container py-2">
        <Marquee pauseOnHover gradient={false}>
          <div className="mx-5">
            <strong>Fast & Reliable Shipping</strong> – your parcels, delivered on time.
          </div>
          <div className="mx-5">
            <strong>Nationwide Coverage</strong> – from doorstep pickup to any destination.
          </div>
          <div className="mx-5">
            <strong>24/7 Customer Support</strong> – assistance whenever you need it.
          </div>
          <div className="mx-5">
            <strong>Secure Handling</strong> – climate-controlled and insured.
          </div>
        </Marquee>
      </div>
    </div>
  )
}

export default Promo
