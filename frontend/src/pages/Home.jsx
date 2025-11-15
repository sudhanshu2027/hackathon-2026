import { Link } from 'react-router-dom';
import { FaUsers, FaLaptopCode, FaTrophy, FaArrowRight } from 'react-icons/fa';
import './Home.css'; // we'll add this custom CSS next

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section text-center">
        <h1 className="hero-title">
          <span className="gradient-text">Hackathon 2026</span> – NIT Silchar
        </h1>
        <p className="hero-subtitle">
          Collaborate, Innovate, and Code your way to victory.
        </p>

        <Link to="/register" className="btn btn-glow mt-3">
          Register Now <FaArrowRight className="ms-2" />
        </Link>
      </div>

      {/* Info Section */}
      <div className="glass-card mt-5">
        <h3 className="text-center mb-4 section-heading">Event Overview</h3>

        <div className="info-grid">
          <div className="info-item">
            <FaUsers className="info-icon" />
            <h5>Team Formation</h5>
            <p>Form a team of up to <strong>3 members</strong> to participate in the hackathon.</p>
          </div>
          <div className="info-item">
            <FaLaptopCode className="info-icon" />
            <h5>Round 1 – Quiz</h5>
            <p>Test your coding fundamentals and problem-solving through an online quiz.</p>
          </div>
          <div className="info-item">
            <FaLaptopCode className="info-icon" />
            <h5>Round 2 – Submission</h5>
            <p>Submit your project idea and code to qualify for the final round.</p>
          </div>
          <div className="info-item">
            <FaTrophy className="info-icon" />
            <h5>Round 3 – Finale</h5>
            <p>Showcase your final project prototype and compete for the grand prize!</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer text-center mt-5">
        <p>
          © 2026 <strong>Hackathon 2026</strong> | Crafted with ❤️ at NIT Silchar
        </p>
      </footer>
    </div>
  );
}
