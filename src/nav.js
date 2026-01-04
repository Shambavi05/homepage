import React, { useState } from "react";
import "./Navbar.css";
import logo from "./assets/logo.webp";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hardwareOpen, setHardwareOpen] = useState(null);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} alt="Logo" className="logo" />
      </div>

      <div className={`nav-center ${open ? "active" : ""}`}>
        <ul>

          {/* Dropdown Item */}
          <li className="dropdown">
            <span onClick={() => setHardwareOpen(hardwareOpen === "hardware" ? null : "hardware")}>
              LoRaWAN Core Hardware ▾
            </span>

            {hardwareOpen === "hardware" && (
              <div className="dropdown-menu">
                <p>LoRaWWAN End Devices(Nodes/Sensors)</p>
                <p>LoRa Modules & Chipsets</p>
                <p>LoRaWAN Development Boards & Kits</p>
                <p>LoRA Antennas & RF Accessories</p>
                <p>LoRaWAN Class A/B/C Device Types</p>
              </div>
            )}
          </li>

          <li className="dropdown">
            <span onClick={() => setHardwareOpen(hardwareOpen === "network" ? null : "network")}>
              LoRaWAN Network Platforms ▾
            </span>

            {hardwareOpen === "network" && (
              <div className="dropdown-menu">
                <p>LoRaWWAN Gateways (Indoor/Outdoor) Copy</p>
                <p>LoRa Network Servers (LNS)</p>
                <p>LoRaWAN Join Servers & Application Servers</p>
                <p>LoRAWAN Cloud & Middleware Platforms</p>
                <p>Private LoRaWAN Network Solutions</p>
              </div>
            )}
          </li>

            <li className="dropdown">
                <span onClick={() => setHardwareOpen(hardwareOpen === "agriculture" ? null : "agriculture")}>
              LoRaWAN Applications ▾
            </span>

            {hardwareOpen === "agriculture" && (
              <div className="dropdown-menu">
                <p>Smart Agriculture </p>
                <p>Smart Cities & Infrastructure Monitoring </p>
                <p>Smart Utility Metering </p>
                <p>Industrial IoT & Predictive Maintenance </p>
                <p>Asset & Vehicle Tracking </p>
              </div>
            )}
          </li>

          <li>About Us</li>

          <li className="mobile-btn">
            <button className="contact-btn">Contact Us</button>
          </li>
        </ul>
      </div>

        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
    </nav>
  );
}
