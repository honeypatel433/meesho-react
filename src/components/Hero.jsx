import React from 'react'

const Hero = () => {
  return (
    <div className="position-relative">

   
      <img  src="/img/hero.png"  alt="hero"  className="img-fluid w-100"  />

    
      <div className="position-absolute top-50  end-0  translate-middle text-white banner-title">
        <h3 className="fw-bold">
          Smart Shopping <br /> Trusted by Millions
        </h3>

        <button className="btn btn-light mt-3 px-4 py-2 fs-4 shop-now-btn text-center">
          Shop Now
        </button>
      </div>

    </div>
  )
}

export default Hero