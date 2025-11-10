
import React from 'react';
import '../assets/css/Four.css';

const Four = () => {

  return (
    <div className="four-section">
      <div className="four-content-wrapper">

        <img src="/Page Error.svg" className="logo" alt="SaasLab Logo" />
        <h2 className="title">Page Not Found</h2>

        <form onSubmit={(e) => e.preventDefault()}>
          <button type="submit" className="go-home-button">
            Go Home
          </button>
        </form>
      </div>
    </div>
  );
};

export default Four;
