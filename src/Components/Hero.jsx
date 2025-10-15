import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // ✅ Import Link for navigation
import "../Pages/Hero.css";

function Hero() {
  const [isLoading, setIsLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showCookie, setShowCookie] = useState(false);

  // Check if cookie consent was already accepted
  useEffect(() => {
    const cookieAccepted = localStorage.getItem("cookieAccepted");
    if (!cookieAccepted) {
      setTimeout(() => setShowCookie(true), 5000); // auto show after 5s
    }
  }, []);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    let minTimer, maxTimer;
    if (isOnline) {
      minTimer = setTimeout(() => {
        setIsLoading(false);
      }, 10000); // 3 minutes
      maxTimer = setTimeout(() => {
        setIsLoading(false);
      }, 300000); // 5 minutes
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, [isOnline]);

  // Close cookie modal + remember choice
  const handleAcceptCookies = () => {
    localStorage.setItem("cookieAccepted", "true");
    setShowCookie(false);
  };

  // Close modal with ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setShowCookie(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (isLoading) {
    return (
      <div className="loader-overlay">
        <div className="spinner"></div>
        <p className="loader-text">
          {isOnline
            ? "Loading... Please wait while we set things up."
            : "No Internet Connection"}
        </p>
      </div>
    );
  }

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span>Trading Pro</span>
          </h1>
          <p className="hero-subtitle">
            Trade stocks, crypto, and other assets in real time with a simple and professional platform.
          </p>

          <div className="hero-buttons">
            {/* ✅ React Router Navigation */}
            <Link to="/markets" className="btn btn-primary">Start Trading</Link>
            <Link to="/portfolio" className="btn btn-secondary">View Portfolio</Link>
            <Link to="/dashboard" className="btn btn-tertiary">Go to Dashboard</Link>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <h2>+1M</h2>
              <p>Users</p>
            </div>
            <div className="stat">
              <h2>+500</h2>
              <p>Assets</p>
            </div>
            <div className="stat">
              <h2>+120</h2>
              <p>Countries</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://ik.imagekit.io/tradingmedia/assets/guide/dashboard-20220828.png"
            alt="Trading dashboard"
          />
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/2349010644902"
        className="whatsapp-button"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        💬
      </a>

      {/* Cookie Floating Button */}
      <button
        className="cookie-button"
        onClick={() => setShowCookie(true)}
        aria-label="Open Cookie Policy"
      >
        🍪
      </button>

      {/* Cookie Modal */}
      {showCookie && (
        <div className="cookie-modal" role="dialog" aria-modal="true">
          <div className="cookie-content">
            <h2>Cookie Policy</h2>
            <p>
              We use cookies to improve your experience on our site, analyze traffic,
              personalize content, and serve targeted advertisements. By continuing
              to use our platform, you agree to our use of cookies.
            </p>
            <p>
              Cookies help us remember your login details, provide secure login,
              collect statistics to optimize site functionality, and deliver
              relevant ads. We may also share information about your use of our site
              with our social media, advertising, and analytics partners.
            </p>
            <p>
              You can manage or disable cookies through your browser settings.
              However, please note that some parts of the site may not function
              properly if cookies are disabled.
            </p>
            <div className="cookie-actions">
              <button
                className="accept-cookie"
                onClick={handleAcceptCookies}
              >
                Accept
              </button>
              <button
                className="close-cookie"
                onClick={() => setShowCookie(false)}
              >
                Decline
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Hero;
