// Explanatory vector sketches for the topics, separate from experimental footage.
function researchSketches() {
  const size = 'viewBox="0 0 300 230" aria-hidden="true"';
  const optics = `<svg ${size} class="optics-art">
    <defs>
      <linearGradient id="beam" x2="0" y2="1">
        <stop stop-color="#1b82b1" stop-opacity=".04"/><stop offset="1" stop-color="#21c9bf" stop-opacity=".46"/>
      </linearGradient>
      <linearGradient id="glass"><stop stop-color="#8fcdcf"/><stop offset=".38" stop-color="#fff"/><stop offset="1" stop-color="#88bfca"/></linearGradient>
    </defs>
    <g stroke-width="1.25" stroke="#226076" stroke-linejoin="round">
      <path d="M22 170 142 122 267 154V164L146 213 22 180Z" fill="#c7e4e6"/>
      <path d="M22 170 142 122 267 154 146 203Z" fill="#f3ffff"/>
      <path d="M146 203v10"/>
      <path d="M94 26v43q50 29 100 0V26" fill="url(#glass)"/>
      <ellipse cx="144" cy="69" rx="50" ry="15" fill="#195264"/>
      <ellipse cx="144" cy="71" rx="38" ry="11" fill="url(#glass)"/>
      <ellipse cx="144" cy="26" rx="50" ry="15" fill="#ebf8f6"/>
      <ellipse cx="144" cy="26" rx="39" ry="10" fill="#a8dfe2"/>
      <path d="M94 53c15 19 85 19 100 0M94 58c15 19 85 19 100 0" fill="none"/>
      <path d="M144 3v184" stroke-dasharray="3 5" opacity=".58"/>
    </g>
    <g class="beam">
      ${[-2,-1,0,1,2].map(n => {
        const x=144+15*n, y=161+4*n;
        return `<path d="M${144+n*9} 72 ${x-32} ${y+13}l64 -26Z" fill="url(#beam)"/>
        <path d="M${x-32} ${y+13}l64 -26" stroke="#069ba0" stroke-width="4"/>`;
      }).join("")}
    </g>
  </svg>`;

  // Keep the original three paths, endpoints, headings and relative radii.
  const swimmers = [
    ["M-4 178C21 121 72 140 92 90S161 36 195 56",195,56,28,21],
    ["M288 179C243 205 165 186 195 136S181 79 136 120",136,120,139,15],
    ["M2 206C63 194 59 141 112 176",112,176,32,12]
  ];
  const active = `<svg ${size} class="active-art">
    <defs>
      <radialGradient id="tpm" cx=".34" cy=".26" r=".79">
        <stop stop-color="#fffef0"/><stop offset=".5" stop-color="#ffec90"/>
        <stop offset=".85" stop-color="#dabb58"/><stop offset="1" stop-color="#a38839"/>
      </radialGradient>
      <linearGradient id="hematite" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#ff9461"/><stop offset=".48" stop-color="#ce4325"/><stop offset="1" stop-color="#8f241e"/>
      </linearGradient>
      <g id="hematite-tpm">
        <circle r="50" fill="url(#tpm)" stroke="#b09b53" stroke-width=".8"/>
        <g transform="translate(36 -5) rotate(-23)">
          <path d="M-19-19 0-30Q4-33 10-32L40-30Q46-30 46-23L44 10Q44 14 39 17L21 27-16 25Q-21 25-21 19V-13Q-21-17-19-19Z" fill="#a93421"/>
          <path d="M-19-19 0-30Q4-33 10-32L40-30Q45-30 45-27L25-15Z" fill="#ff8756"/>
          <path d="M25-15 45-27Q47-26 46-21L44 10Q44 14 39 17L21 27Z" fill="#98291d"/>
          <path d="M-15-20 19-18Q27-18 26-10L24 21Q24 28 16 28L-15 25Q-21 25-21 19V-13Q-21-20-15-20Z" fill="url(#hematite)"/>
          <path d="M-15-19 19-17Q26-17 25-10L23 21" stroke="#ffc098" stroke-width="1.5" opacity=".8"/>
        </g>
        <circle r="50" fill="url(#tpm)" opacity=".72"/>
        <ellipse cx="-18" cy="-25" rx="14" ry="7" transform="rotate(-32 -18 -25)" fill="#fff" opacity=".43"/>
      </g>
    </defs>
    ${swimmers.map(([d,x,y,angle,r]) => `
      <path class="trail" d="${d}" stroke="#2b8792" stroke-dasharray="2 7" stroke-width="2.5"/>
      <use href="#hematite-tpm" transform="translate(${x} ${y}) rotate(${angle+198}) scale(${r/50})"/>`).join("")}
  </svg>`;

  // Nearly touching spheres on a triangular lattice around two pores.
  const network=["  oo      "," ooooo   o","oo   oo  o","o    oooo ","oo   oo oo"," ooooo   o","  o oo  oo"," o   oooo ","oo    oo  "];
  const gels = `<svg ${size} class="gels-art">
    <defs>
      <radialGradient id="bead" cx=".3" cy=".22" r=".83"><stop stop-color="#edffff"/><stop offset=".29" stop-color="#6acbcc"/><stop offset=".85" stop-color="#137d8c"/><stop offset="1" stop-color="#225576"/></radialGradient>
    </defs>
    ${network.map((line,y) => Array.from(line,(c,x) => c === "o" ?
      `<circle class="bead" style="--i:${(x+y)%5}" cx="${15+x*26+13*(y%2)}" cy="${22.5*y+24}" r="12.8" fill="url(#bead)"/>` : "").join("")).join("")}
  </svg>`;
  return optics+active+gels;
}
