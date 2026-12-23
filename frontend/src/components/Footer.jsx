const Footer = () => {
  return (
    <footer className="siteFooter">
      <div className="footer-container" data-reveal>
        <div className="footer-main">
          <div className="footer-brand">
            <span className="brand-mark">Z</span>
            <div>
              <strong>Zaafraan &amp; Saffron</strong>
              <p>A little more than a meal.</p>
            </div>
          </div>
          <div className="footer-links">
            <a href="#about">OUR STORY</a>
            <a href="#menu">THE MENU</a>
            <a href="#reservation">RESERVATIONS</a>
          </div>
          <div className="footer-details">
            <p>Kurukshetra, Haryana</p>
            <p>Open · 5:00 PM – 12:00 AM</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Zaafraan &amp; Saffron. All rights reserved.</span>
          <a href="#heroSection">BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;