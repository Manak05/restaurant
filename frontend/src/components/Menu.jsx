import { useEffect, useRef } from "react";
import { data } from "../restApi.json";
import { prefersReducedMotion } from "../utils/motion";
import "./Menu.css";

const dishes = data[0].dishes;

// All numbers are in the reference image's pixels (735 wide).
const SHAPES = [
  { bead: [466, 295], d: "M108 219 C88 244 75 272 75 303 C75 345 96 376 116 390 C140 417 195 417 235 404 C265 390 280 362 282 322 C288 280 328 246 382 246 C420 246 450 268 466 295 L478 311" },
  { bead: [266, 508], d: "M478 428 C462 455 438 473 395 473 C350 473 325 465 298 470 C276 475 267 490 266 508 L255 524" },
  { bead: [466, 720], d: "M238 659 C248 680 265 692 300 691 C340 690 368 684 408 685 C445 686 462 700 466 720 L478 736" },
];

// Every three rows the pattern repeats, mirrored, 640px lower.
const place = (i) => {
  const flip = Math.floor(i / 3) % 2 === 1;
  const dy = Math.floor(i / 3) * 640;
  return { x: (x) => (flip ? 735 - x : x), y: (y) => y + dy };
};
const centerY = (i) => place(i).y([153, 369, 578][i % 3]);
const HEIGHT = centerY(dishes.length - 1) + 140;

const links = dishes.slice(1).map((_, i) => {
  const at = place(i);
  const { d, bead } = SHAPES[i % 3];
  return {
    d: d.replace(/(\d+) (\d+)/g, (_m, x, y) => `${at.x(+x)} ${at.y(+y)}`),
    bead: [at.x(bead[0]), at.y(bead[1])],
    bowl: i % 3 === 0 ? [at.x(132), at.y(398)] : null,
  };
});

const EASE = 600; // higher = softer, slower follow (ms)
const MAX_SPEED = 700; // fastest the stream may travel (units per second)
const TAIL = 20; // length of each curve that continues past its bead

const Bead = ({ x, y }) => (
  <g className="om-node" transform={`translate(${x} ${y})`}>
    <circle className="om-glow" r="22" fill="url(#om-glow)" />
    <circle className="om-bead" r="7" fill="#dfc898" />
  </g>
);

const Menu = () => {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const beads = stage.querySelectorAll(".om-node");
    let total = 0;

    const lines = Array.from(stage.querySelectorAll(".om-stream"), (el) => {
      const line = { el, from: total, size: el.getTotalLength() };
      total += line.size;
      return line;
    });

    let current = 0;
    let target = 0;
    let frame = 0;
    let previous = 0;

    const paint = () => {
      lines.forEach(({ el, from, size }, i) => {
        const shown = Math.min(1, Math.max(0, (current - from) / size));
        el.style.strokeDashoffset = 1 - shown;
        el.style.visibility = shown > 0 ? "visible" : "hidden";
        beads[i + 1].classList.toggle("is-lit", current >= from + size - TAIL);
      });
      beads[0].classList.toggle("is-lit", current > 1);
    };

    // With reduced motion on, show everything lit and still.
    if (prefersReducedMotion()) {
      current = total;
      paint();
      return undefined;
    }

    const tick = (time) => {
      const dt = previous ? Math.min(50, time - previous) : 16;
      previous = time;
      const eased = (target - current) * (1 - Math.exp(-dt / EASE));
      const limit = (MAX_SPEED * dt) / 1000;
      current += Math.max(-limit, Math.min(limit, eased));
      if (Math.abs(target - current) < 0.5) current = target;
      paint();
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const box = stage.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - box.top) / box.height));
      target = progress * total;
      if (!frame && target !== current) {
        previous = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    paint();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true });
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="menu" id="menu">
      <div className="menu-container" data-reveal>
        <div className="menu-heading">
          <div>
            <p className="eyebrow">FROM OUR KITCHEN</p>
            <h2 className="heading">A few <em>favourites.</em></h2>
          </div>
          <p className="menu-intro">
            Thoughtfully prepared, generously shared. Explore a selection from our kitchen.
          </p>
        </div>

        <div className="om">
          <div className="om-stage" ref={stageRef} style={{ aspectRatio: `735 / ${HEIGHT}` }}>
            <svg className="om-svg" viewBox={`0 0 735 ${HEIGHT}`} aria-hidden="true">
              <defs>
                <radialGradient id="om-glow">
                  <stop offset="0%" stopColor="#ffe9b0" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#dfc898" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#dfc898" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* black shading inside the curves */}
              {links.map(({ d }, i) => (
                <path key={i} d={d} fill="#000" />
              ))}

              <path className="om-line" d="M252 92 L266 82" />
              {links.map(({ d, bowl }, i) => (
                <g key={i}>
                  <path className="om-line" d={d} fill="none" />
                  <path className="om-stream" d={d} pathLength="1" fill="none" />
                  {bowl && (
                    <g transform={`translate(${bowl[0]} ${bowl[1]})`}>
                      <circle className="om-halo" r="33" />
                      <circle className="om-bowl" r="21" />
                      <circle className="om-cream" r="14" />
                    </g>
                  )}
                </g>
              ))}

              <Bead x={266} y={82} />
              {links.map(({ bead }, i) => (
                <Bead key={i} x={bead[0]} y={bead[1]} />
              ))}
            </svg>

            {dishes.map((dish, i) => {
              const left = i % 2 === 0;
              const cy = centerY(i);
              const words = dish.title.toLowerCase().split(" ");
              const last = words.length > 1 ? words.pop() : "";
              return (
                <article key={dish.id}>
                  <div className="om-text" style={{ "--x": left ? 270 : 236, "--y": cy - 73, "--pad": left ? 39 : 42 }}>
                    <h3>{words.join(" ")}</h3>
                    <h4>{last}</h4>
                    {dish.description && <p>{dish.description}</p>}
                    <a href="#reservation">reserve <i aria-hidden="true">→</i></a>
                  </div>
                  <div className="om-plate" style={{ "--x": left ? 178 : 554, "--y": cy }}>
                    <img src={dish.image} alt={dish.title.toLowerCase()} loading="lazy" />
                  </div>
                  <span className="om-tag" style={{ "--x": left ? 72 : 628, "--y": cy - 2 }}>
                    {dish.category}
                  </span>
                </article>
              );
            })}
          </div>
        </div>

        <p className="menu-note">Our menu follows the seasons. Ask us what is special today.</p>
      </div>
    </section>
  );
};

export default Menu;