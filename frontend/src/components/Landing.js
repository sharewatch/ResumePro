import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { FileText, Sparkles, Download, CheckCircle } from 'lucide-react';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="header-container">
          <div className="logo-section" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            <img 
              src="/recruitment_logo.jpg" 
              alt="Resume Builder Pro" 
              className="logo-image"
            />
            <div className="logo-text">
              <h1>Resume Builder Pro</h1>
              <p>AI-Powered</p>
            </div>
          </div>
          <Button 
            onClick={() => navigate('/builder')}
            className="header-cta-button"
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>AI-Powered Resume Builder</span>
          </div>
          
          <h1 className="hero-title">
            Create Your Perfect Resume in <span className="gradient-text">Minutes</span>
          </h1>
          
          <p className="hero-subtitle">
            Build professional, ATS-optimised resumes with AI assistance. Choose from 15+ templates,
            get instant feedback, and land your dream job faster.
          </p>

          <div className="hero-actions">
            <Button 
              onClick={() => navigate('/builder')}
              className="cta-button"
              size="lg"
            >
              <FileText size={20} />
              Start Building Free
            </Button>
            <Button 
              variant="outline"
              onClick={() => navigate('/builder')}
              className="secondary-button"
              size="lg"
            >
              View Examples
            </Button>
          </div>

          <div className="social-proof">
            <div className="trust-badges">
              <CheckCircle size={16} className="check-icon" />
              <span>Join 50,000+ job seekers</span>
            </div>
            <div className="trust-badges">
              <CheckCircle size={16} className="check-icon" />
              <span>No credit card required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2L2 8l12 6 12-6-12-6z"/>
                <path d="M2 17l12 6 12-6M2 12l12 6 12-6"/>
              </svg>
            </div>
            <h3>15+ Professional Templates</h3>
            <p>Choose from diverse, ATS-friendly designs for every industry</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Sparkles size={32} />
            </div>
            <h3>AI-Powered Analysis</h3>
            <p>Get instant ATS score, keyword suggestions, and optimization tips</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Download size={32} />
            </div>
            <h3>Easy Export & Import</h3>
            <p>Download as PDF/DOCX or import existing resume to enhance</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Choose Template</h3>
            <p>Pick a design that matches your industry from our library</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Add Your Information</h3>
            <p>Fill in your details or import an existing resume</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Download & Apply</h3>
            <p>Export your polished resume and start applying!</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Build Your Resume?</h2>
        <p>Join thousands of job seekers who landed their dream roles</p>
        <Button 
          onClick={() => navigate('/builder')}
          className="cta-button-large"
          size="lg"
        >
          Get Started Now - It's Free
        </Button>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>&copy; 2026 Resume Builder Pro. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Landing;
