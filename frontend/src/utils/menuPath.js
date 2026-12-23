// Curves are traced from the reference image, in its own pixel coordinates,
// for a left dish centred at (180,153) and a right dish at (555,368).
// Each pair of real dishes stretches (or mirrors) that frame to fit.
const LOOP = {
  from: 139,
  to: 220,
  curves: [
    [[85, 240], [74, 268], [75, 308]],
    [[77, 360], [108, 412], [165, 414]],
    [[235, 416], [272, 385], [280, 325]],
    [[290, 265], [335, 246], [380, 246]],
    [[425, 246], [452, 272]],
  ],
};
const SWEEP_HIGH = {
  from: 140,
  to: 220,
  curves: [
    [[290, 258], [325, 261], [365, 258]],
    [[418, 254], [462, 254]],
  ],
};
const SWEEP_LOW = {
  from: 54,
  to: 220,
  curves: [
    [[252, 268], [303, 262], [355, 265]],
    [[412, 269], [450, 272]],
  ],
};
const MOTIFS = [LOOP, SWEEP_HIGH, SWEEP_LOW];

const rad = (deg) => (deg * Math.PI) / 180;

export const buildMenuPath = (dishes, width) => {
  const onRing = (dish, angle) => ({
    x: dish.x + Math.cos(rad(angle)) * dish.r,
    y: dish.y + Math.sin(rad(angle)) * dish.r,
  });
  const text = ({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`;

  let angle = -45;
  const beads = [onRing(dishes[0], angle)];
  let d = `M ${text(beads[0])}`;

  for (let i = 0; i < dishes.length - 1; i += 1) {
    const a = dishes[i];
    const b = dishes[i + 1];
    const side = Math.sign(b.x - a.x) || 1;
    const screen = (deg) => (side > 0 ? deg : 180 - deg);
    const { from, to, curves } = MOTIFS[i % MOTIFS.length];

    // Travel round the outer side of the dish to where the next curve leaves.
    const sweep = side > 0 ? 0 : 1;
    const departAngle = screen(from);
    const turn = (((sweep ? departAngle - angle : angle - departAngle) % 360) + 360) % 360;
    d += ` A ${a.r} ${a.r} 0 ${turn > 180 ? 1 : 0} ${sweep} ${text(onRing(a, departAngle))}`;

    const map = ([x, y]) => ({
      x: Math.min(width - 8, Math.max(8, a.x + ((x - 180) / 375) * (b.x - a.x))),
      y: a.y + ((y - 153) / 215) * (b.y - a.y),
    });
    angle = screen(to);
    const end = onRing(b, angle);
    curves.forEach((curve) => {
      const points = curve.map(map);
      if (points.length === 2) points.push(end);
      d += ` C ${points.map(text).join(", ")}`;
    });
    beads.push(end);
  }

  return { d, beads };
};