import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Home.css';

export default function Home() {
  const { currentUser } = useAuth();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <h2>AI-Driven Auto-Scaling Strategies</h2>
        <p>
          A smarter way to manage cloud resources.  
          Balancing <strong>cost-efficiency</strong> with <strong>performance</strong> using Artificial Intelligence.
        </p>
        <div className="hero-buttons">
          <Link to="/about" className="btn">Learn More</Link>
          <Link to="/features" className="btn">Explore Features</Link>
        </div>
      </section>

      {/* Overview Cards */}
      <section className="page">
        <h2>Quick Overview</h2>

        <div className="section-card">
          <h3>1. 📖 About the Project</h3>
          <p>
            Learn how AI-powered predictive analytics can improve cloud efficiency and reduce costs by 25% or more.
          </p>
          <Link to="/about" className="link-btn">Read More →</Link>
        </div>

        <div className="section-card">
          <h3>2. ⚡ Features</h3>
          <p>
            From predictive scaling to multi-cloud support, explore the features that make our solution unique.
          </p>
          <Link to="/features" className="link-btn">View Features →</Link>
        </div>

        <div className="section-card">
          <h3>3. 📊 Dashboard</h3>
          <p>
            Monitor live metrics, forecasts, and costs in a smart AI-driven dashboard interface.
          </p>
          <Link to="/dashboard" className="link-btn">Go to Dashboard →</Link>
        </div>

        <div className="section-card">
          <h3>4. 📩 Contact Us</h3>
          <p>
            Have questions? Get in touch with our team or send us a direct message.
          </p>
          <Link to="/contact" className="link-btn">Contact →</Link>
        </div>
      </section>

      {/* Auth Buttons */}
      {!currentUser && (
        <section className="page">
          <h2>Get Started</h2>
          <div className="section-card center">
            <p>Access your account or create a new one to explore more.</p>
            <div className="auth-buttons">
              <Link to="/login" className="btn">Login</Link>
              <Link to="/register" className="btn secondary">Register</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
