import React, { useState, useEffect } from 'react';
import './AdventureTravel.css';

const AdventureTravel = () => {
  const [email, setEmail] = useState('');

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    // Add subscription logic here
    setEmail('');
  };

  // Function to handle scroll animations
  useEffect(() => {
    const revealElements = () => {
      const sections = document.querySelectorAll('.section-title, .deals-container, .features-container, .destination, .savings-features, .stat');
      
      sections.forEach((section) => {
        const windowHeight = window.innerHeight;
        const elementTop = section.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
          section.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', revealElements);
    // Call once to check elements that might be in view on load
    revealElements();

    // Clean up the event listener when component unmounts
    return () => {
      window.removeEventListener('scroll', revealElements);
    };
  }, []);

  return (
    <div className="adventure-container">
      {/* Header Section */}
      <header className="header">
        <div className="logo">
          <h1>GO<span>ADVENTURE</span></h1>
        </div>
        <nav className="nav-links">
          <a href="#" className="nav-link">Login</a>
          <a href="#" className="nav-link signup">Sign Up</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h2><span className="highlight">UP TO 60% OFF</span> ADVENTURE TRAVEL</h2>
          <p>JOIN OVER 40,000 MEMBERS...</p>
          <p className="subtext">Get exclusive access to members only deals and travel inspiration directly to your inbox</p>
          
          <form className="subscription-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={handleEmailChange}
                required
              />
              <button type="submit">SUBSCRIBE</button>
            </div>
          </form>
          <p className="terms-text">No Spam | See terms & conditions</p>
        </div>
      </section>

      {/* Recent Deals Section */}
      <section className="deals-section">
        <h2 className="section-title reveal">Recent Deals</h2>
        <div className="deals-container reveal">
          <div className="deal-card">
            <div className="deal-image patagonia"></div>
            <div className="deal-content">
              <h3>Patagonia Wilderness Trek</h3>
              <p>10 days from $3,599 $1,879</p>
            </div>
          </div>

          <div className="deal-card">
            <div className="deal-image gorilla"></div>
            <div className="deal-content">
              <h3>12-Days Gorilla and Chimp Trek</h3>
              <p>12 days from $5,995 $3,596</p>
            </div>
          </div>

          <div className="deal-card">
            <div className="deal-image croatia"></div>
            <div className="deal-content">
              <h3>Discover Croatia & Italy Adventure</h3>
              <p>7 days from $1,899 $979</p>
            </div>
          </div>

          <div className="deal-card">
            <div className="deal-image maldives"></div>
            <div className="deal-content">
              <h3>13-Days Unique Maldives Experience</h3>
              <p>13 days from $7,599 $3,866</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2 className="section-title reveal">How It Works</h2>
        <div className="features-container reveal">
          <div className="feature">
            <div className="feature-icon handpicked"></div>
            <h3>Handpicked Adventures</h3>
            <p>We carefully curate more than 500 adventures</p>
          </div>

          <div className="feature">
            <div className="feature-icon deals"></div>
            <h3>Exclusive Deals</h3>
            <p>From local gems to highlights</p>
          </div>

          <div className="feature">
            <div className="feature-icon trips"></div>
            <h3>Trips that match your interests</h3>
            <p>From local gems to highlights</p>
          </div>
        </div>
      </section>

      {/* App Promo Section */}
      <section className="app-promo">
        <div className="app-content">
          <h2>Sign up & Save</h2>
          <h3>Your SOURCE for the top deals from the world's best adventure tour operators.</h3>
          <p>Sign up and never miss another adventure...</p>
        </div>
        <div className="app-image"></div>
      </section>

      {/* Destinations Section */}
      <section className="destinations">
        <h2 className="section-title reveal">Popular Destinations</h2>
        <div className="destinations-grid">
          <div className="destination australia reveal">
            <h3>Explore</h3>
            <h4>AUSTRALIA</h4>
          </div>
          <div className="destination india reveal">
            <h3>Uncover</h3>
            <h4>INDIA</h4>
          </div>
          <div className="destination peru reveal">
            <h3>Discover</h3>
            <h4>PERU</h4>
          </div>
          <div className="destination bali reveal">
            <h3>Paradise</h3>
            <h4>BALI</h4>
          </div>
          <div className="destination hawaii reveal">
            <h3>Adventure</h3>
            <h4>HAWAII</h4>
          </div>
        </div>
      </section>

      {/* Savings Banner */}
      <section className="savings-banner">
        <h2>Huge Savings Across 7 Continents</h2>
        <div className="savings-features">
          <div className="savings-feature">
            <div className="savings-icon"></div>
            <h4>EARLY BIRD DEALS</h4>
            <p>Lorem ipsum dolor sit amet</p>
          </div>
          <div className="savings-feature">
            <div className="savings-icon"></div>
            <h4>LAST-MINUTE DEALS</h4>
            <p>Lorem ipsum dolor sit amet</p>
          </div>
          <div className="savings-feature">
            <div className="savings-icon"></div>
            <h4>2-FOR-1 DEALS</h4>
            <p>Lorem ipsum dolor sit amet</p>
          </div>
          <div className="savings-feature">
            <div className="savings-icon"></div>
            <h4>EXCLUSIVE MEMBER DEALS</h4>
            <p>Lorem ipsum dolor sit amet</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat reveal">
          <div className="stat-icon"></div>
          <div className="stat-info">
            <h4>739,945</h4>
            <p>Adventures booked</p>
          </div>
        </div>
        <div className="stat reveal">
          <div className="stat-icon"></div>
          <div className="stat-info">
            <h4>124.5M</h4>
            <p>Dollars saved</p>
          </div>
        </div>
        <div className="stat reveal">
          <div className="stat-icon"></div>
          <div className="stat-info">
            <h4>5.0</h4>
            <p>Customer rating</p>
          </div>
        </div>
        <div className="stat reveal">
          <div className="stat-icon"></div>
          <div className="stat-info">
            <h4>100%</h4>
            <p>No hassle refunds</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-links">
          <a href="#">ABOUT</a>
          <a href="#">FIND GREAT DEALS</a>
          <a href="#">F.A.Q.s</a>
          <a href="#">CONTACT</a>
          <a href="#">TERMS OF USE</a>
          <a href="#">PRIVACY POLICY</a>
        </div>
        <div className="footer-bottom">
          <p className="copyright">© 2025 GOADVENTURE. All rights reserved.</p>
          <div className="payment-methods">
            <span className="payment visa"></span>
            <span className="payment mastercard"></span>
            <span className="payment paypal"></span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AdventureTravel;