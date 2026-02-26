import React from "react";
import "./Footer.css";
import sectionDivider from "../assets/images/Group-1.png";
import careerBg from "../assets/images/Group-489-1-e1727763153201.png";

const Footer = () => {
  return (
    <>
      <div className="section-divider">
        <img src={sectionDivider} alt="" />
      </div>

      <section className="career-footer">
        <div
          className="career-bg"
          style={{ backgroundImage: `url(${careerBg})` }}
        ></div>

        <div className="career-container">
          <div className="career-top">
            <div className="career-text">
              <h2>Build Your career with us</h2>
              <p>
                To ignite your passion, collaborate on innovative projects,
                and shape a dynamic career with endless growth opportunities.
              </p>
            </div>

            <div className="career-btn">
              <a href="#" className="explore-btn">Explore</a>
            </div>
          </div>

          <div className="divider"></div>

          <div className="footer-columns">
            <div className="col"><h4>ARDE</h4></div>

            <div className="col">
              <h4>COMPANY</h4>
              <ul>
                <li>About</li>
                <li>Services</li>
                <li>Industries</li>
                <li>Works</li>
                <li>Career</li>
                <li>Contact Us</li>
              </ul>
            </div>

            <div className="col">
              <h4>WORKS</h4>
              <ul>
                <li>Case Study</li>
                <li>Portfolio</li>
              </ul>
            </div>

            <div className="col">
              <h4>STATUTORY</h4>
              <ul>
                <li>Terms & Conditions</li>
                <li>Disclaimer</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© Arde Interactive. All Rights Reserved</p>
            <div className="bottom-line"></div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;