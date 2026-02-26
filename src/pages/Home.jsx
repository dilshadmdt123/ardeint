import React from "react";
import { useEffect } from "react";
import "./Home.css";

/* IMAGE IMPORTS */
import logo from "../assets/images/arde_logo.png";
import heroIcon from "../assets/images/circle-nine-connect-7.png";

import shapeLeft from "../assets/images/Group-4-e1727340075488.png";
import shapeCenter from "../assets/images/Group-6.png";
import shapeRight from "../assets/images/circle-nine-connect-7-1.png";

import arrowImg from "../assets/images/dot-arrow.png";
import exp1 from "../assets/images/EXP-CC-.jpg";
import exp2 from "../assets/images/EXP-ES-.jpg";
import exp3 from "../assets/images/EXP-IB-.jpg";
import exp4 from "../assets/images/EXP-PD1-.jpg";
import exp5 from "../assets/images/EXP-VP-.jpg";
import trg from "../assets/images/Path-1.png";
import logo1 from "../assets/images/1-damac.png";
import logo2 from "../assets/images/10-namaste.png";
import logo3 from "../assets/images/11-waii.png";
import logo4 from "../assets/images/12-hospiraa.png";
import logo5 from "../assets/images/2-SANAD.png";
import logo6 from "../assets/images/3-skyluxinc.png";
import logo7 from "../assets/images/4-ramraj.png";
import logo8 from "../assets/images/5-alaya.png";
import logo9 from "../assets/images/9-hr-tech.png";

import sectionDivider from "../assets/images/Group-1.png";
import careerBg from "../assets/images/Group-489-1-e1727763153201.png";

/* VIDEO */
import heroVideo from "../assets/videos/hero_video.mp4";

const Home = () => {
    useEffect(() => {
    const sections = document.querySelectorAll(".fade-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);
  return (
    <>


      {/* HERO */}
      <section className="hero fade-section">
        <div className="container">
          <div className="hero-video-wrapper">
            <video autoPlay muted loop playsInline>
              <source src={heroVideo} type="video/mp4" />
            </video>
          </div>

          <div className="hero-tagline">
            <img src={heroIcon} alt="Icon" />
            <p className="tagline-text">
              Transforming digital experiences<br />
              into interactive solutions
            </p>
          </div>

          <p className="hero-description">
            We’re a passionate bunch of storytellers, designers, and tech geeks who love turning ideas into something remarkable.
            We build powerful branding services that resonate with your audience and achieve your goals.
          </p>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="what-we-do fade-section">
        <div className="container">
          <div className="section-label">WHAT WE DO</div>

          <div className="services-grid">

            <div className="service-item">
              <div className="service-top">
                <h3>Brand Development</h3>
                <span className="arrow">↗</span>
              </div>
              <p>
                We develop strong brand foundations, craft visual identities, and create
                consistent communication that resonates with your target audience.
              </p>
              <div className="divider"></div>
            </div>

            <div className="service-item">
              <div className="service-top">
                <h3>UI/UX</h3>
                <span className="arrow">↗</span>
              </div>
              <p>
                We design experiences that move people. Our approach blends creativity
                with functionality to build digital products users love to explore.
              </p>
              <div className="divider"></div>
            </div>

            <div className="service-item">
              <div className="service-top">
                <h3>Package Design</h3>
                <span className="arrow">↗</span>
              </div>
              <p>
                From FMCG and retail to luxury products, we craft modern,
                sustainable, and premium packaging that elevates your shelf presence.
              </p>
              <div className="divider"></div>
            </div>

            <div className="service-item">
              <div className="service-top">
                <h3>Website Design & Development</h3>
                <span className="arrow">↗</span>
              </div>
              <p>
                We build digital experiences that are visually stunning, user-focused,
                and results-driven. Our websites are designed with performance,
                scalability, and SEO in mind.
              </p>
              <div className="divider"></div>
            </div>

          </div>
        </div>
      </section>

      {/* OVERLAY SECTION */}
      <section className="overlay-section">
        <div className="overlay-wrapper">
          <img src={shapeLeft} className="shape shape-left" alt="" />
          <img src={shapeCenter} className="shape shape-center" alt="" />
          <img src={shapeRight} className="shape shape-right" alt="" />
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="expertise-section ">
        <div className="expertise-header fade-section">
          <div className="left-text">
            <h2>EXPERTISE</h2>
          </div>
          <div className="right-arrow">
            <img src={arrowImg} alt="arrow" />
          </div>
        </div>

        <div className="expertise-gallery fade-section" >
          <div className="gallery-item"><img src={exp1} alt="" /></div>
          <div className="gallery-item"><img src={exp2} alt="" /></div>
          <div className="gallery-item"><img src={exp3} alt="" /></div>
          <div className="gallery-item"><img src={exp4} alt="" /></div>
          <div className="gallery-item last-item"><img src={exp5} alt="" /></div>
        </div>

        <div className="expertise-footer">
          <div className="footer-text fade-section">
            <p>
             So, how exactly do we work our magic? It's simple. We take your creative vision<br />
             and bring it to life with our classy designs. And guess what? You won't even<br />
             need to worry about publicity – our designs speak volumes on their own.
            </p>
          </div>
          <div className="footer-image">
            <img src={trg} alt="" />
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="clients-section">
        <div className="clients-container fade-section">
          <h2 className="clients-heading">CLIENTS</h2>

          <div className="logo-slider">
            <div className="logo-track">
              <img src={logo1} alt="hrtech" />
              <img src={logo2} alt="Namaste AI" />
              <img src={logo3} alt="WAI Insurance" />
              <img src={logo4} alt="Hospiraa" />
              <img src={logo5} alt="hrtech" />
              <img src={logo6} alt="Namaste AI" />
              <img src={logo7} alt="WAI Insurance" />
              <img src={logo8} alt="Hospiraa" />
              <img src={logo9} alt="Hospiraa" />
            </div>
          </div>
        </div>
      </section>

     
    </>
  );
};

export default Home;