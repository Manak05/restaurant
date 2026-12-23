import { Link } from "react-scroll";
import { prefersReducedMotion } from "../utils/motion";

const About = () => {
  const smoothScroll = !prefersReducedMotion();

  return (
    <section className="about" id="about">
      <div className="about-container" data-reveal>
        <div className="about-image">
          <img src="/about.png" alt="A colorful salad bowl with greens and grilled chicken" loading="lazy" />
          <span className="image-caption">A little more than a meal</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">OUR STORY</p>
          <h2 className="heading">A sense of place.<br /><em>A taste of elsewhere.</em></h2>
          <p className="about-lead">The best meals make you feel at home—and take you somewhere new.</p>
          <p className="about-body">
            At Zaafraan &amp; Saffron, the vivid soul of Indian cooking meets a
            quieter, contemporary touch. Every plate begins with spices chosen
            for their character, seasonal ingredients, and the care of a kitchen
            that believes the details matter.
          </p>
          <Link to="menu" smooth={smoothScroll} duration={600} className="text-link">
            MEET US AT THE TABLE <span aria-hidden="true">↗</span>
          </Link>
          <div className="about-signoff">With warmth, from our kitchen</div>
        </div>
      </div>
    </section>
  );
};

export default About;
