import { useId } from "react";

const BOWLS = [
  { x: 112, y: 142, food: "#E0A020", swirl: "#F6CE63" }, // dal
  { x: 200, y: 98, food: "#B23A1E", swirl: "#E0692F" }, // curry
  { x: 288, y: 142, food: "#4C8B3B", swirl: "#8CC063" }, // greens
];

/** A steel canteen plate seen from above. `empty` draws it before serving. */
const Thali = ({ empty = false, className = "" }) => {
  const id = useId();
  const steel = `url(#${id}-steel)`;
  const well = `url(#${id}-well)`;

  return (
    <svg
      className={`thali ${className}`}
      viewBox="0 0 400 400"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-steel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6F8F9" />
          <stop offset="0.45" stopColor="#BFC7CC" />
          <stop offset="0.6" stopColor="#E9EDEF" />
          <stop offset="1" stopColor="#A3ADB3" />
        </linearGradient>
        <linearGradient id={`${id}-well`} x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#EEF1F3" />
          <stop offset="1" stopColor="#C6CED2" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="196" fill={steel} />
      <circle cx="200" cy="200" r="178" fill="#98A2A8" />
      <circle cx="200" cy="202" r="176" fill={well} />

      {empty && (
        <>
          <circle
            cx="200"
            cy="201"
            r="118"
            fill="none"
            stroke="#98A2A8"
            strokeWidth="3"
          />
          <circle
            cx="200"
            cy="204"
            r="117"
            fill="none"
            stroke="#FFF"
            strokeWidth="3"
          />
          {/* spoon */}
          <g transform="rotate(38 200 200)">
            <rect
              x="197"
              y="160"
              width="14"
              height="156"
              rx="7"
              fill="#000"
              opacity="0.14"
            />
            <ellipse
              cx="204"
              cy="122"
              rx="31"
              ry="43"
              fill="#000"
              opacity="0.14"
            />
            <rect
              x="193"
              y="154"
              width="14"
              height="156"
              rx="7"
              fill={steel}
              stroke="#98A2A8"
            />
            <ellipse
              cx="200"
              cy="116"
              rx="31"
              ry="43"
              fill={steel}
              stroke="#98A2A8"
            />
            <ellipse cx="200" cy="118" rx="22" ry="33" fill={well} />
          </g>
        </>
      )}

      {!empty && (
        <>
          {BOWLS.map(({ x, y, food, swirl }) => (
            <g key={x}>
              <circle cx={x + 3} cy={y + 5} r="47" fill="#000" opacity="0.14" />
              <circle cx={x} cy={y} r="47" fill={steel} />
              <circle cx={x} cy={y} r="39" fill={food} />
              <path
                d={`M${x - 22} ${y + 4}q10 -24 26 -13t-6 22t-16 -8`}
                fill="none"
                stroke={swirl}
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx={x + 18} cy={y - 14} r="4" fill={swirl} />
              <circle cx={x + 13} cy={y + 18} r="3" fill={swirl} />
            </g>
          ))}

          {/* rotis */}
          <ellipse
            cx="136"
            cy="270"
            rx="68"
            ry="66"
            fill="#000"
            opacity="0.1"
          />
          <circle cx="132" cy="262" r="66" fill="#D9A55F" />
          <circle cx="140" cy="256" r="64" fill="#EDC687" />
          <g fill="#B97A3A" opacity="0.75">
            <circle cx="118" cy="236" r="7" />
            <circle cx="152" cy="226" r="5" />
            <circle cx="162" cy="262" r="8" />
            <circle cx="130" cy="280" r="6" />
            <circle cx="106" cy="264" r="4" />
            <circle cx="152" cy="294" r="4" />
          </g>

          {/* rice */}
          <path
            d="M232 262c-6-34 20-58 52-54s54 26 46 58-28 52-56 48-38-24-42-52z"
            fill="#FBF8EE"
          />
          <g stroke="#DCD5BF" strokeWidth="4" strokeLinecap="round">
            <path d="M256 246l8 4M280 232l9-2M304 250l4 8M270 272l9-3M296 280l8 5M262 290l7 4M288 258l6 5M312 274l5-7" />
          </g>
          <path d="M274 236q10 -12 22 -4q-8 12 -22 4z" fill="#5C9A43" />

          {/* lime and chilli */}
          <path d="M184 336a24 24 0 0 1 46 -10z" fill="#7FB13B" />
          <path d="M190 333a18 18 0 0 1 34 -8z" fill="#D7E88F" />
          <path
            d="M204 178q18 14 8 38"
            fill="none"
            stroke="#C8281F"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M204 178l-7 -7"
            stroke="#4C8B3B"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </>
      )}

      <path
        d="M60 92A178 178 0 0 1 150 29"
        fill="none"
        stroke="#FFF"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
};

export default Thali;
