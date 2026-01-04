import React from "react";
import heroImage from "./assets/background.webp";
import { FiArrowRight } from "react-icons/fi";
import "./home.css";


export default function Hero() {
  return (
  <section
  style={{
    height: "100vh",
    position: "relative",
    backgroundImage: `linear-gradient(rgba(108, 73, 165, 0.65), rgba(177, 190, 218, 0.65)), url(${heroImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "column",   // stack heading and paragraph vertically
    justifyContent: "center",
    alignItems: "left",
    color: "white",
    textAlign: "left",
  }}
>
  {/* Overlay for blur effect */}
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.3)",
      backdropFilter: "blur(1px)",
      zIndex: 2,
    }}
  ></div>

  {/* Text on top */}
  <div style={{ zIndex: 9 }}>
    <h1 style={{ fontSize: "60px", marginBottom: "40px", marginLeft: "20px"}}>
  Reliable, Scalable Wireless  <br />
  <span className="highlight-text">Connectivity for </span> <br />
  Smarter Operations
</h1>


    <p style={{ fontSize: "20px", margin: "0 auto" , marginLeft: "20px"}}>
      LoRaWANTech’s LoRaWAN Technology delivers low-power, long-range IoT solutions <br />
      tailored to meet industrial and commercial demands
    </p> 
    <br />
    <div className="contact-wrapper">
  <button className="ContactUs" style={{ marginLeft: "20px" }}>
  Contact Us
</button>


  <div className="arrow-circle">
    <FiArrowRight size={16} />
  </div>
</div>
  </div>
</section>
  )}
