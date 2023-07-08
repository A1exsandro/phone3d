import React from 'react';

function DisplaySection() {
  const handlescrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }

  return (
    <div className="display-section wrapper">
      <h2 className="title">New</h2>
      <p className="text">Brilliant.</p>
        <span className="description">
          A display that's up to 2x bribhter in the sun.
        </span>
        <button className='button'>Try me!</button>
        <button className='back-button' onClick={handlescrollToTop}>Top</button>
    </div>
  );
}

export default DisplaySection;
