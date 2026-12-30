// Opening curtain: a light bulb draws itself, then lifts away. Pure CSS, so it never traps the page.
export default function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <path pathLength="1" d="M60 18c-20 0-34 15-34 33 0 12 6 19 12 26 4 5 6 9 6 15h32c0-6 2-10 6-15 6-7 12-14 12-26 0-18-14-33-34-33z" />
        <path pathLength="1" d="M46 100h28M49 108h22M54 116h12" />
        <path pathLength="1" d="M60 2v8M14 14l8 8M106 14l-8 8M4 52h12M104 52h12" />
      </svg>
      <p>Thinking digital…</p>
    </div>
  );
}
