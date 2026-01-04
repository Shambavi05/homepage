import React from "react";
import { FiSettings, FiShare2, FiLayers } from "react-icons/fi";
import "./features.css";
import "./buttons.css";

export default function Third() {
  return (
    <>
      {/* Heading Section */}
      <section
        style={{
          height: "10vh",
          position: "relative",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "left",
          color: "darkblue",
          textAlign: "left",
        }}
      >
        <div style={{ zIndex: 7 }}>
          <h1 style={{ fontSize: "40px", marginBottom: "5px", marginLeft: "20px" }}>
            Our Core LoRaWAN Technology
          </h1>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="features">
        <div className="feature-card">
          <FiSettings className="feature-icon" />
          <h3>LoRaWAN Core Hardware</h3>
          <p style={{ fontSize: "20px"}}>
            LoRaWANTech’s LoRaWAN Core Hardware forms the backbone of any reliable IoT
            infrastructure. Our product suite includes industrial-grade gateways, base
            stations, and transceivers that support long-range connectivity with minimal
            power usage.
          </p>
          < br/>
          <button className="learn-more-btn">Learn More</button>
        </div>

        <div className="feature-card">
          <FiShare2 className="feature-icon" />
          <h3>LoRaWAN Network Platforms</h3>
          <p style={{ fontSize: "20px"}}>
            Our network platforms enable businesses to manage, monitor, and scale their
            LoRaWAN-based deployments with ease. LoRaWANTech offers private and public
            network options with intuitive dashboards.
          </p>
          < br/>
          < br/>
          < br/>
          <button className="learn-more-btn">Learn More</button>

        </div>

        <div className="feature-card">
          <FiLayers className="feature-icon" />
          <h3>LoRaWAN Applications</h3>
          <p style={{ fontSize: "20px"}}>
            LoRaWANTech delivers customized LoRaWAN applications to meet the needs of
            various industries, including agriculture, logistics, smart cities, utilities,
            and industrial automation.
          </p>
          < br/>
          < br/>
          < br/>
          <button className="learn-more-btn">Learn More</button>
        </div>
      </section>
    </>
  );
}
