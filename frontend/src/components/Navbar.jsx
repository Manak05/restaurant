import { useState } from "react";
import { data } from "../restApi.json";
import { Link } from "react-scroll";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { prefersReducedMotion } from "../utils/motion";

const Navbar = () => {
  const [show, setShow] = useState(false);
  const closeMenu = () => setShow(false);
  const smoothScroll = !prefersReducedMotion();

  return (
    <nav className="siteNav" aria-label="Main navigation">
      <Link to="heroSection" smooth={smoothScroll} duration={500} className="brand" onClick={closeMenu}>
        <span className="brand-mark">Z</span>
        <span className="brand-name">
          ZAAFRAAN <small>&amp; SAFFRON</small>
        </span>
      </Link>

      <div className={show ? "navLinks showmenu" : "navLinks"}>
        <div className="links">
          {data[0].navbarLinks.map((element) => (
            <Link
              to={element.link}
              spy
              smooth={smoothScroll}
              duration={500}
              key={element.id}
              onClick={closeMenu}
            >
              {element.title}
            </Link>
          ))}
        </div>
        <Link
          to="menu"
          smooth={smoothScroll}
          duration={500}
          className="menuBtn"
          onClick={closeMenu}
        >
          EXPLORE MENU
        </Link>
      </div>

      <button
        className="hamburger"
        type="button"
        aria-label={show ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={show}
        onClick={() => setShow((visible) => !visible)}
      >
        {show ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
      </button>
    </nav>
  );
};

export default Navbar;
