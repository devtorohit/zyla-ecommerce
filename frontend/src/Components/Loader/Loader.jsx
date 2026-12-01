import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import './Loader.css';

const Loader = () => {

  let [Showretry, SetShowretry] = useState(false);

  useEffect(() => {
      const buttonTimer = setTimeout(() => {
        SetShowretry(true);
      }, 6000);

    return () => clearTimeout(buttonTimer);
  }, [])

  const handleretry = ()=>{
    window.location.reload()
  }
  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="spinner"></div>

        {Showretry && <div className='retry-wrapper'>
          <p className='retry-text'>Taking too long to respond...</p>
          <button className='retry-btn' onClick={handleretry}>Retry Now</button>
        </div>}
      </div>
    </div>
  );
};

export default Loader;