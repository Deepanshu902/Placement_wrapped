export function Burst({ size = 38 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="currentColor"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x="44"
          y="2"
          width="12"
          height="53"
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
    </svg>
  );
}
// Inked CRT runner, drawn as a single scalable print plate.
export function Runner() {
  return (
    <svg
      className="runner"
      role="img"
      aria-label="A smiling retro computer running in trainers"
      viewBox="0 0 360 190"
    >
      <defs>
        <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".85" fill="#242124" />
        </pattern>
      </defs>
      <g
        fill="none"
        stroke="#212024"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M19 67h65M33 75h38M10 106h51M27 113h24M274 94h61M273 102h33"
          strokeWidth="1.6"
        />
        <ellipse
          cx="173"
          cy="177"
          rx="105"
          ry="4"
          fill="#27232a"
          stroke="none"
        />
        <path
          d="M142 120q-4 25-36 20l-15-6m101-12q25 8 30 36"
          strokeWidth="11"
        />
        <path
          d="M101 133l-13-13q-5-4-10 4l-11 13q-17 16-10 20c13 6 33-5 48-17zM209 155q-4 5-5 15l2 5h57q6-5-2-10l-24-8-7-9q-8 0-10 8z"
          fill="#f7f0d7"
        />
        <path d="M56 153q15 8 46-17M207 170h57M84 127l9 5m-13 0 9 5m140 17-5 7m12-5-5 7" />
        <path d="M194 78q38 30 54-23M111 85q-36-7-43 20" strokeWidth="9" />
        <path
          d="M241 55q-7-6-5-11 2-3 7 1-5-17 1-18 4 0 6 11 2-18 7-15 3 1 0 15 9-13 12-8 2 3-8 16 8-4 9 0 0 6-15 13zM70 98q-9-6-15 0-7 1-9 8-5 10 1 10l5-6q-5 14 1 13l6-10q-1 14 5 7l4-11q5 6 8 1z"
          fill="#f7f0d7"
        />
        <g transform="rotate(-8 157 79)">
          <path d="M109 36l22-12 92 4-6 85-24 13-88-11z" fill="#f6efd8" />
          <path d="M201 40l22-12-6 85-24 13z" fill="url(#dots)" />
          <path d="M109 36l92 4-8 86-88-11z" fill="#f3ecd9" />
          <path d="M117 46l72 2-5 54-71-7z" fill="#252329" />
          <path
            d="M130 63q5-8 11 0m18 1q6-8 11 1M136 78q13 18 29 0"
            stroke="#f6eedb"
            strokeWidth="4"
          />
          <path d="M116 104l32 3m10 1 6 .5m11 1 6 .5M209 55l6-3m-7 10 6-3m-7 10 6-3" />
        </g>
        <path
          d="m285 30 3-13 3 13 12 3-12 4-3 12-3-12-12-4zM48 48l2-8 2 8 8 2-8 2-2 8-2-8-8-2z"
          fill="#252329"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}
