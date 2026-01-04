import React from "react";
import { CheckCircle } from "lucide-react";
import "./fifth.css";

export default function IoTSection() {
  return (
    <section className="iot-section">
      {/* LEFT CONTENT */}
      <div className="iot-left">
        <h1>
          Innovation That <br />
          <span>Powers Scalable</span> <br />
          IoT Networks
        </h1>

        <p>
          With LoRaWANTech’s LoRaWAN Technology, your business can:
        </p>
      </div>

      {/* RIGHT CARD */}
      <div className="iot-right">
        <ul className="feature-list">
          <li>
            <CheckCircle size={20} />
            <span>
              Extend IoT coverage to rural and urban zones with minimal infrastructure
            </span>
          </li>

          <li>
            <CheckCircle size={20} />
            <span>
              Optimize energy usage with low-power device communication
            </span>
          </li>

          <li>
            <CheckCircle size={20} />
            <span>
              Monitor assets, environments, and equipment in real time
            </span>
          </li>

          <li>
            <CheckCircle size={20} />
            <span>
              Securely transmit data across multiple endpoints
            </span>
          </li>

          <li>
            <CheckCircle size={20} />
            <span>
              Scale operations without adding complexity or cost
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
