/**
 * A simplified drawing of Seoul: the Han River, a hint of streets and a pin
 * for the studio in Gangnam, south of the river. Not to scale.
 */
export function SeoulMap({ caption, pinLabel }: { caption?: string; pinLabel: string }) {
  return (
    <figure className="map">
      <div className="map-stage">
        <svg viewBox="0 0 640 400" role="img" aria-label={caption ?? pinLabel}>
          <defs>
            <linearGradient id="map-river" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#6d3bff" stopOpacity="0.5" />
              <stop offset="0.5" stopColor="#ff2f7d" stopOpacity="0.42" />
              <stop offset="1" stopColor="#ff5a1f" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="map-pin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff5a1f" />
              <stop offset="1" stopColor="#6d3bff" />
            </linearGradient>
            <pattern id="map-grid" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
              <path d="M34 0H0V34" fill="none" stroke="#0b1020" strokeOpacity="0.07" strokeWidth="1" />
            </pattern>
          </defs>

          <rect width="640" height="400" fill="#ffffff" />
          <rect width="640" height="400" fill="url(#map-grid)" />

          {/* main roads */}
          <g fill="none" stroke="#0b1020" strokeOpacity="0.14" strokeWidth="5" strokeLinecap="round">
            <path d="M40 60 C180 90 300 70 440 30" />
            <path d="M120 400 C170 330 250 300 330 310 S520 340 640 300" />
            <path d="M470 400 C460 330 470 290 500 240" />
            <path d="M250 0 C240 60 260 110 290 150" />
          </g>

          {/* Han River: flows east to west with its wide bends */}
          <path
            d="M660 118 C590 124 548 168 492 204 C430 244 370 190 312 176 C246 160 196 214 140 232 C90 248 40 236 -20 262"
            fill="none"
            stroke="url(#map-river)"
            strokeWidth="46"
            strokeLinecap="round"
          />
          <path
            d="M660 118 C590 124 548 168 492 204 C430 244 370 190 312 176 C246 160 196 214 140 232 C90 248 40 236 -20 262"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="2 10"
          />

          {/* labels */}
          <text className="map-big" x="36" y="64">
            Seoul
          </text>
          <text className="map-label" x="186" y="196" transform="rotate(-18 186 196)">
            Han River
          </text>
          <text className="map-label" x="292" y="112">
            Jung-gu
          </text>
          <text className="map-label" x="80" y="322">
            Yeongdeungpo
          </text>
          <text className="map-label strong" x="396" y="342">
            Gangnam-gu
          </text>

          {/* compass */}
          <g transform="translate(590 348)">
            <circle r="20" fill="#ffffff" stroke="#0b1020" strokeOpacity="0.14" />
            <path d="M0 -12 L5 4 L0 1 L-5 4 Z" fill="#0b1020" />
            <text className="map-label" x="0" y="15" textAnchor="middle" fontSize="8">
              N
            </text>
          </g>

          {/* studio pin */}
          <g transform="translate(452 276)">
            <circle className="map-pulse" r="14" fill="url(#map-pin)" />
            <circle r="14" fill="url(#map-pin)" />
            <circle r="5" fill="#ffffff" />
          </g>
          <g transform="translate(476 262)">
            <rect width="104" height="30" rx="15" fill="#0b1020" />
            <text className="map-chip" x="52" y="20" textAnchor="middle">
              {pinLabel}
            </text>
          </g>
        </svg>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
