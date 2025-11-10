import React from 'react';
import '../assets/css/Contact.css';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="container-large">
        <div className="contact-section-component">
          <div className="contact-top-content">
            <h2 className="contact-heading">
              Connect with Your Trusted Accounting Advisors
            </h2>
          </div>

          <div className="contact-bottom-content">
            <div className="bottom-left">
              <h4 className="bottom-left-heading">
                Reach us anytime via Call, Email, or a Visit
              </h4>

              <div className="contact-details">
                <div className="contact-item">
                  <div className="icon-wrapper">
                    <img
                      src="/public/phone.svg"
                      alt="SaasLab Logo"
                      className="contact-icon"
                    />
                  </div>
                  <div className="details-info">
                    <h5>Give us call</h5>
                    <p>(407) 298-9140 x1192</p>
                  </div>
                  <div className="arrow-icon-wrapper">
                    <div className="arrow-icon">
                      <img
                        src="/public/arrow.svg"
                        alt="SaasLab Logo"
                        className="contact-icon"
                      />
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="icon-wrapper">
                    <img
                      src="/public/mail.svg"
                      alt="SaasLab Logo"
                      className="contact-icon"
                    />
                  </div>
                  <div className="details-info">
                    <h5>Send us Email</h5>
                    <p>Henry.Blick@hotmail.com</p>
                  </div>
                  <div className="arrow-icon-wrapper">
                    <div className="arrow-icon">
                      <img
                        src="/public/arrow.svg"
                        alt="SaasLab Logo"
                        className="contact-icon"
                      />
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="icon-wrapper">
                    <img
                      src="/public/loc.svg"
                      alt="SaasLab Logo"
                      className="contact-icon"
                    />
                  </div>
                  <div className="details-info">
                    <h5>Our Location</h5>
                    <p>59875 Parisian Fork</p>
                  </div>
                  <div className="arrow-icon-wrapper">
                    <div className="arrow-icon">
                      <img
                        src="/public/arrow.svg"
                        alt="SaasLab Logo"
                        className="contact-icon"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bottom-right">
              <form className="contact-form">
                <div className="form-row">
                  <input type="text" placeholder="Enter your first name" />
                  <input type="text" placeholder="Enter your last name" />
                </div>
                <input type="email" placeholder="Enter your e-mail" />
                <input type="text" placeholder="Enter your phone number" />
                <input type="text" placeholder="Enter the subject to discuss" />
                <textarea placeholder="Write your message"></textarea>
                <button type="submit">Send message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
