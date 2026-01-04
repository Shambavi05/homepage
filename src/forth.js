import React from "react";
import SideImage from "./assets/sideimage.webp";
import "./VerticalCards.css";
import { BookImage, Store, CodeXml, Network, Factory } from "lucide-react";


export default function VerticalCards(){
  return (
    <div className="vertical-section">
      <div className="vertical-layout">

        {/* LEFT IMAGE */}
        <div className="image-box">
          <img src={SideImage} alt="Testing Systems" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="content-box">
          <h2 className="section-title" style={{fontSize: "30px", color: "darkblue"}}>
            Why Choose LoRaWANTech for <br />
            LoRaWAN Technology
          </h2>
          < br/>

        {/* RIGHT CONTENT */}
        <ol className="cards-list">
  <li className="card-item">
    <div className="icon">
      <BookImage size={22} />
    </div>
    <div className="content">
      <h3>Trusted Partner</h3>
      <p>Headquartered in Detroit, Michigan, with a growing B2B footprint across North America.</p>
    </div>
  </li>

  <li className="card-item">
    <div className="icon">
      <Store size={22} />
    </div>
    <div className="content">
      <h3>Reliable Products</h3>
      <p> Engineered for longevity, minimal downtime, and harsh environments. </p>
    </div>
  </li>

  <li className="card-item">
    <div className="icon">
      <CodeXml size={22} />
    </div>
    <div className="content">
      <h3>Custom Deployment</h3>
      <p> Tailored solutions with expert support from consultation to post-deployment. </p>
    </div>
  </li>

    <li className="card-item">
    <div className="icon">
      <Network size={22} />
    </div>
    <div className="content">
      <h3>Custom Deployment</h3>
      <p> Tailored solutions with expert support from consultation to post-deployment. </p>
    </div>
  </li>

  <li className="card-item">
    <div className="icon">
      <Factory size={22} />
    </div>
    <div className="content">
      <h3>Industry Versatility</h3>
      <p> Serving sectors such as manufacturing, utilities, logistics, agriculture, and smart cities.</p>
    </div>
  </li>
</ol>

      </div>
    </div>
    </div>
  )
        };
