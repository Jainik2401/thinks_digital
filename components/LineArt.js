// Original single-weight line drawings. Every stroke has pathLength 1 so CSS can "draw" it.
const ART = {
  bulb: [
    "M60 18c-20 0-34 15-34 33 0 12 6 19 12 26 4 5 6 9 6 15h32c0-6 2-10 6-15 6-7 12-14 12-26 0-18-14-33-34-33z",
    "M46 100h28M49 108h22M54 116h12",
    "M50 92V66l-8-12 9 6 9-8 9 8 9-6-8 12v26",
    "M60 2v8M14 14l8 8M106 14l-8 8M4 52h12M104 52h12",
  ],
  megaphone: [
    "M18 48h18l46-24v72L36 72H18c-6 0-8-4-8-12s2-12 8-12z",
    "M30 72l8 34h14l-7-32",
    "M82 46c10 2 10 26 0 28",
    "M94 36c18 10 18 38 0 48M104 24c28 18 28 54 0 72",
  ],
  chart: [
    "M14 10v96h96",
    "M28 106V78h14v28M54 106V60h14v46M80 106V42h14v64",
    "M24 62l26-20 18 8 36-34",
    "M88 14h18v18",
  ],
  plane: [
    "M8 56l104-44-30 96-26-30z",
    "M56 78l56-66M56 78v28l14-16",
    "M4 112c14-2 18-10 30-12M10 94c8 0 12-4 18-6",
  ],
};

export default function LineArt({ name, className = "" }) {
  return (
    <svg className={`lineart draw ${className}`} viewBox="0 0 120 120" aria-hidden="true">
      {ART[name].map((d, i) => (
        <path key={d} d={d} pathLength="1" style={{ "--i": i }} />
      ))}
    </svg>
  );
}
