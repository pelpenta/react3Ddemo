import React from 'react'

// フィルムグレイン。SVGのfeTurbulenceをそのまま敷くと「紙物」っぽい質感が出て、
// CGの清潔すぎる印象（=AIっぽさ）を打ち消せる。CSSアニメで微妙に蠢かせる。

const Grain = () => {
  return (
    <div className="grain" aria-hidden>
      <svg xmlns="http://www.w3.org/2000/svg">
        <filter id="grain-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-noise)" />
      </svg>
    </div>
  )
}

export default Grain
