import React from "react";
import Logo from "./assets/logo.webp";

export default function Footer() {
  const footerSectionStyle = {
    flex: 1,
    padding: "20px",
    minWidth: "200px",
    fontSize: "19px",
  };

  const footerContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    backgroundColor: "#c0cac4ff",
    color: "#7977c9ff",
    padding: "40px 20px",
  };

  const footerBottomStyle = {
    textAlign: "center",
    backgroundColor: "#564ac4ff",
    padding: "15px",
    fontSize: "16px",
  };

  const ulStyle = {
    listStyleType: "none",
    padding: 0,
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#2c62d6ff",
    display: "block",
    marginBottom: "8px",
  };

  return (
    <footer>
      {/* Footer Main */}
      <div style={footerContainerStyle}>

        {/* About Enviro Forest */}
        <div
          style={{
            ...footerSectionStyle,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <img
            src={Logo}
            alt="Enviro Forest Logo"
            style={{ width: "110px", marginBottom: "12px", height: "90px"}}
          />

          <p style={{ lineHeight: "1.3" }}>
            LoRaWAN Technology is revolutionizing how industries manage operations—offering long-range, low-power communication networks that drive automation, enable remote monitoring, and reduce infrastructure complexity.
          </p>
        </div>

        {/* Quick Links */}
        <div style={footerSectionStyle}>
          <h3>LoraWanTech Hardware</h3>
          <ul style={ulStyle}>
            {[
              { name: "LoRaWAN End Devices", link: "hero.js" },
              { name: "LoRa Modules & Chipsets", link: "sub.js" },
              { name: "LoRaWAN Development Kits", link: "sub.js" },
              { name: "LoRa Antennas", link: "sub.js" },
              { name: " LoRaWAN Class A/B/C ", link: "sub.js" },
            ].map((item) => (
              <li key={item.name}>
                <a href={item.link} style={linkStyle}>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div style={footerSectionStyle}>
          <h3> LoraWanTech Network </h3>
          <ul style={ulStyle}>
            {[
              { name: "LoRaWAN Gateways ", link: "hero.js" },
              { name: "LoRa Network Servers ", link: "sub.js" },
              { name: "LoRaWAN Join Servers ", link: "sub.js" },
              { name: "LoRaWAN Cloud Platforms ", link: "sub.js" },
              { name: "Private LoRaWAN Network", link: "sub.js" },
            ].map((item) => (
              <li key={item.name}>
                <a href={item.link} style={linkStyle}>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div style={footerSectionStyle}>
          <h3>LoraWanTech Application </h3>
          <ul style={ulStyle}>
            {[
              { name: "Smart Agriculture", link: "hero.js" },
              { name: "Smart Cities", link: "sub.js" },
              { name: "Smart Utility", link: "sub.js" },
              { name: "Industrial IoT", link: "sub.js" },
              { name: "Asset Tracking", link: "sub.js" },
            ].map((service) => (
              <li key ={service.name}>
                <a href={service.link} style={linkStyle}>
                  {service.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Location */}
        <div style={footerSectionStyle}>
          <h3>Location</h3>
          <p>607 Shelby St Ste 700,</p>
          <p>Detroit, MI 48226</p>

          <iframe
            title="Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2588.5993178503827!2d-83.0483924!3d42.32929059999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x883b2d3aeb1d6cef%3A0x5cb331097060cfe4!2s607%20Shelby%20St%20Suite%20700%2C%20Detroit%2C%20MI%2048226%2C%20USA!5e1!3m2!1sen!2slk!4v1767479049910!5m2!1sen!2slk" 
            width="100%"
            height="200"
            style={{ border: 0, borderRadius: "10px", marginTop: "10px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>

      {/* Footer Bottom */}
      <div style={footerBottomStyle}>
        <p style={{color: "white"}}> Copyright &copy; lorawantech.com </p>
      </div>
    </footer>
  )}
