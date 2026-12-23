import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { HiOutlineArrowUp } from "react-icons/hi";
import { prefersReducedMotion } from "../utils/motion";

const SCROLL_THRESHOLD = 180;

const BackToHome = () => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let frameId = 0;
    let previousVisibility = false;

    const updateVisibility = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const nextVisibility = window.scrollY > SCROLL_THRESHOLD;
        if (nextVisibility !== previousVisibility) {
          previousVisibility = nextVisibility;
          setIsVisible(nextVisibility);
        }
      });
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [location.pathname]);

  const returnHome = () => {
    if (location.pathname !== "/") {
      navigate("/");
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <button
      className={`back-home-button${isVisible ? " is-visible" : ""}`}
      type="button"
      aria-label="Return to home"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      onClick={returnHome}
    >
      <HiOutlineArrowUp aria-hidden="true" />
    </button>
  );
};

export default BackToHome;
