import React from "react";

export const ContactInfo = (props) => {
  return (
    <div id="portfolio" className="text-center">
      <div className="container">
        <div className="section-title">
          <h2>Contact Us</h2>
          <p> We are committed to providing the highest quality product and services for all Transmission line Tools and stringing equipment for overhead power lines. </p>
        </div>
        <div className="custom-contact-container">
          <div className="custom-contact-content">
            <p className="custom-contact-heading">Get In Touch</p>
            <p className="custom-contact-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore reiciendis ipsam saepe nemo reprehenderit cupiditate nam ab in error quas?</p>
            <ul className="custom-contact-ul">
              <li>
                <i className="fa-solid fa-location-dot"></i>
                <div className="custom-contact-texts">
                  <span className="custom-contact-text-title">Address</span>
                  <span className="custom-contact-text-text">India , Delhi</span>
                </div>
              </li>
              <li>
                <i className="fa-solid fa-phone"></i>
                <div className="custom-contact-texts">
                  <span className="custom-contact-text-title">Phone Number</span>
                  <span className="custom-contact-text-text">+123-456-789</span>
                </div>
              </li>
              <li>
                <i className="fa-solid fa-envelope"></i>
                <div className="custom-contact-texts">
                  <span className="custom-contact-text-title">E-Mail</span>
                  <span className="custom-contact-text-text">mailto@gmail.com</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="custom-contact-form"></div>
        </div>
      </div>
    </div>
  );
};

