import React from 'react';
import spacy from "../component/img/spacy.png"
import { useTypewriter, Cursor } from 'react-simple-typewriter';

const HeroSection = () => {


  const [text] = useTypewriter({
    words: ['Web Developer', 'FrontEnd Developer', 'React Designer'],
    loop: 0,
    typeSpeed: 80,
    deleteSpeed: 50,
    delaySpeed: 1000,
  });

  return (
    <>
      <div id='home'>
        <br />
        <br />
        <br />
        <br />
        <br />

        <div className='container mt-5  ' style={{ margin: "auto", minHeight: "85vh", height:"85vh" }}>


          <div className='row align-items-center  justify-content-between'>
            <div className='col-12 col-md-7 hero-text-layer'>
              <button className='p-2 fs-4 bg-light fw-bold mb-3' style={{ cursor: "default" }}>
                Wellcome All In My Portofolio
              </button>
              <br />
              <br />

              <h1 className='fw-bold text-light' style={{ fontSize: "50px" }}>Hi! I'm</h1>
              <h1 className='fw-bold text-light' style={{ fontSize: "50px" }}>Mohamed Nasser , </h1>

              <h1 className='text-light ' style={{ fontWeight: 'bold', fontSize: "50px" }}>
                <span className='' style={{ color: '#ff0101', fontSize: "50px" }}>{text}</span>
                <Cursor cursorStyle="|" cursorColor="#aa367c" />
              </h1>
              <p className="mt-3 fw-bold text-light" style={{ fontSize: "20px" }}>Hello Everyone I have 7 Months Of Experience in Web Development</p>
            </div>
            <div className="animated col-12 col-md-5 hero-img-layer" style={{ zIndex: "-1" }}>
              <img src={spacy} className="img-fluid" alt="Space Element" style={{ maxWidth: "100%", height: "auto" }} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;