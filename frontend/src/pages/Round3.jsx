import "./Round3.css";
import { FaMapMarkerAlt, FaCalendarAlt, FaLightbulb } from "react-icons/fa";

export default function Round3() {
  return (
    <div className="round3-container">
      <div className="round3-card">
        <h2 className="round3-title">
          <span>Round 3</span> – Final Hackathon Challenge 🏁
        </h2>

        <div className="round3-info">
          <p>
            <strong><FaMapMarkerAlt className="icon" /> Mode:</strong>{" "}
            Offline at NIT Silchar Campus
          </p>
          <p>
            <strong><FaCalendarAlt className="icon" /> Date:</strong>{" "}
            February 2026 (Last Week)
          </p>
          <p>
            <strong><FaLightbulb className="icon" /> Objective:</strong>{" "}
            Real-world problem solving using <b>AI/ML</b> and{" "}
            <b>Software Engineering</b> skills.
          </p>
        </div>

        <div className="round3-description">
          Each qualified team will receive the final challenge dataset and{" "}
          <b>24 hours</b> to develop a working prototype.
        </div>

        <div className="round3-note">
          <strong>Note:</strong> This is a <b>display round only</b>. Evaluation
          and coding happen onsite.
        </div>
      </div>
    </div>
  );
}
