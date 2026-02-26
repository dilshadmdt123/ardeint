import React from "react";
import "./aboutus.css";
import { useEffect } from "react";
import banner from "../assets/images/about-us.jpg";
import Lottie from "lottie-react";
//import animationData from "../assets/lottie/about-animation.json"; // your lottie file

const About = () => {
 useEffect(() => {
  const handleScroll = () => {
    const section = document.querySelector(".parallax-section");
    const image = document.querySelector(".parallax-image");

    if (!section || !image) return;

    const rect = section.getBoundingClientRect();
    const speed = 0.3;

    if (rect.top <= window.innerHeight && rect.bottom >= 0) {
      image.style.transform = `translateY(${rect.top * speed}px)`;
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);
  return (
    <>
      <section className="about-hero">
        <div className="about-container">

          {/* LEFT SIDE */}
          <div className="about-left">
            <p className="about-label">ABOUT US</p>

            <h1 className="about-heading">
              DEDICATED TO DELIVERING CREATIVE AND <br />
              TECHNOLOGY-DRIVEN EXPERIENCES
            </h1>
          </div>

          {/* RIGHT SIDE 
          <div className="about-right">
            <Lottie animationData={animationData} loop={true} />
          </div>*/}

        </div>
      </section>
      
      <section className="about-banner">
        <img
          src={banner}
          alt="banner"
        />
      </section>

<section className="about-next-section">
  <div className="container">

    {/* TOP ROW */}
    <div className="top-row">
      <div className="left-heading">
        <h2>Innovative thinkers<br /> with marketing abilities</h2>
      </div>

      <div className="right-text">
        <p>
       ARDE Interactive is an UAE-based creative and digital agency specialising in branding, UI/UX design, web design and development, product packaging design, and content production. We help businesses build powerful brand identities, seamless digital experiences, and visually captivating packaging that leave a lasting impression. With a strong presence in Dubai, Abu Dhabi, and across the GCC, we combine design strategy, innovation, and cultural insight to create work that connects with audiences.
        </p>
      </div>
    </div>

    {/* BOTTOM ROW */}
    <div className="bottom-row">

      {/* COLUMN 1 */}
      <div className="column">
        <div className="divider"></div>
        <h3>Global Projects Done</h3>
        <p>
          From bustling cities to remote corners of the globe,
          ARDE Interactive has left its mark with successful
          projects worldwide.
        </p>
      </div>

      {/* COLUMN 2 */}
      <div className="column">
        <div className="divider"></div>
        <h3>15+ Years of Experience</h3>
        <p>
          With over 15 years in the design world,
          ARDE Interactive brings a wealth of knowledge
          and expertise to every project.
        </p>
      </div>

    </div>

  </div>
</section>
<section className="parallax-section">
  <div className="parallax-image"></div>
</section>


<section className="about-next-section">
  <div className="container">

    {/* TOP ROW */}
    <div className="top-row">
      <div className="left-heading">
        <h2>Unique Digital<br />
Ideas for<br /> Successful <br /> Businesses</h2>
      </div>

      <div className="right-text">
        <p>
At ARDE, our main goal is to make you happy and satisfied. We aim to create an environment where working on your projects with us feels like collaborating with a cherished friend. From startups to established enterprises, our goal is to transform ideas into experiences that inspire, engage, and drive growth — making us one of the most trusted branding and web design agencies in the UAE.       </p>
      </div>
    </div>
    </div>
    </section>
    </>
  );
};

export default About;