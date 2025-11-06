import React, { useEffect, useRef } from 'react';
import './Sponsors.css';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { gsap } from 'gsap';

const Sponsors = () => {
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 40, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.5,
        ease: 'power3.out',
        delay: 0.3,
      }
    );
  }, []);

  return (
    <>
      <Navbar />
      <div className="sponsors-container-dark">
        <h1 className="sponsors-heading-dark text-red-500">OUR SPONSORS</h1>
        <div className="updating-section-dark">
          <h2 ref={textRef} className="updating-text-dark">
            Updating Soon
          </h2>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Sponsors;
