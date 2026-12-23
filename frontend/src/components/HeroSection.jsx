import Navbar from "./Navbar";
import { Link } from "react-scroll";
import { prefersReducedMotion } from "../utils/motion";

const HeroSection = () => {
  const smoothScroll = !prefersReducedMotion();

  return (
    <section className="heroSection" id="heroSection">
      <Navbar />
      <div className="hero-container">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A TABLE WORTH GATHERING AROUND</p>
          <h1>Rooted in spice.<br /><em>Made to be savoured.</em></h1>
          <p className="hero-description">
            An intimate celebration of Indian flavours, thoughtful craft, and
            the pleasure of a meal shared slowly.
          </p>
          <div className="hero-actions">
            <Link to="reservation" smooth={smoothScroll} duration={600} className="button button-gold">
              RESERVE A TABLE <span aria-hidden="true">↗</span>
            </Link>
            <Link to="menu" smooth={smoothScroll} duration={600} className="text-link">
              Discover the menu <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>

        <div className="hero-art" aria-label="A selection of beautifully plated dishes">
          <div className="hero-orbit" />
          <figure className="hero-photo hero-photo-main">
            <img
              src="/hero1.png"
              alt="A stack of golden pancakes finished with syrup"
              fetchPriority="high"
            />
          </figure>
          <figure className="hero-photo hero-photo-detail">
            <img src="/hero2.png" alt="A chef-crafted burger with pickled red onion" />
          </figure>
          <div className="hero-note">
            <span>GOOD</span>
            <strong>FOOD</strong>
          </div>
        </div>
      </div>
      <div className="hero-bottomline">
        <span></span>
        <span>INDIAN CUISINE · A MODERN PERSPECTIVE</span>
        </div>
    </section>
  );
};

export default HeroSection;
