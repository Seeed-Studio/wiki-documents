import React from 'react';

export default function Workshop() {
  return (
    <svg aria-hidden="true" className="rp-workshop" viewBox="0 0 440 190">
      <defs>
        <radialGradient id="rp-xmas-glow">
          <stop stopColor="#ffcf66" stopOpacity=".65"/><stop offset="1" stopColor="#ffcf66" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="rp-xmas-glass" x2=".6" y2="1">
          <stop stopColor="#456775"/><stop offset=".55" stopColor="#142f3e"/><stop offset="1" stopColor="#081e27"/>
        </linearGradient>
        <linearGradient id="rp-xmas-shell" x2=".3" y2="1">
          <stop stopColor="white"/><stop offset=".62" stopColor="#eef8f9"/><stop offset="1" stopColor="#9dbcc5"/>
        </linearGradient>
        <linearGradient id="rp-xmas-red" x2=".8" y2="1">
          <stop stopColor="#ff7260"/><stop offset=".6" stopColor="#e93242"/><stop offset="1" stopColor="#ab1733"/>
        </linearGradient>
        <path id="rp-xmas-spark" d="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10" fill="#ffbf53"/>
        <g id="rp-xmas-pine">
          <path fill="#0b534b" d="M0 0l-60 112Q0 136 60 112Z"/>
          <path fill="#10806a" d="M0 0l-48 79Q0 99 48 79Z"/>
          <path fill="#24a37d" d="M0 0l-34 46Q0 64 34 46Z"/>
          <path d="M-31 44Q-21 51-14 47T1 48T15 48T31 44M-45 77Q-29 87-20 82T-3 84T17 84T45 77M-56 111Q-40 120-30 116T-8 118T15 119T34 116T56 111" fill="none" stroke="#e5fbf7" strokeWidth="7" strokeLinecap="round"/>
        </g>
        <g id="rp-xmas-gift">
          <path d="M0 0h48v38H0z" fill="url(#rp-xmas-red)"/>
          <path d="M-3-4h54V7H-3z" fill="#ff5956"/>
          <path d="M24-3Q-3-12 12-17Q19-19 24-3Q29-20 37-16Q47-10 24-3" fill="none" stroke="#ffce68" strokeWidth="5"/>
          <path d="M0 7h48v3H0zM40 10h8v28h-8z" fill="#7d162a" opacity=".32"/>
          <path d="M19-4h10v42H19z" fill="#ffce68"/>
        </g>
      </defs>
      <use href="#rp-xmas-spark" x="39" y="82"/><use href="#rp-xmas-spark" x="118" y="30"/>
      <use href="#rp-xmas-spark" x="255" y="67"/><use href="#rp-xmas-spark" x="408" y="73"/>
      <g fill="#89cfcc">
        <circle cx="85" cy="58" r="3"/><circle cx="277" cy="29" r="3"/>
        <circle cx="383" cy="34" r="2"/><circle cx="19" cy="132" r="3"/>
        <circle cx="134" cy="76" r="2"/><circle cx="424" cy="120" r="3"/>
      </g>
      <use href="#rp-xmas-pine" transform="translate(82 74) scale(.86)"/>
      <use href="#rp-xmas-pine" transform="translate(379 86) scale(.78)"/>
      <use href="#rp-xmas-pine" transform="translate(326 26) scale(1.25)"/>
      <circle cx="326" cy="27" r="36" fill="url(#rp-xmas-glow)"/>
      <path d="M285 82Q339 101 354 65M276 123Q314 141 378 118" fill="none" stroke="#ffdd88" strokeWidth="2" strokeLinecap="round"/>
      <path fill="#ffcb59" d="M326 4l6 13 15 2-11 10 3 15-13-7-13 7 3-15-11-10 15-2z"/>
      <g fill="#ffce5a"><circle cx="343" cy="72" r="5"/><circle cx="306" cy="111" r="6"/><circle cx="367" cy="153" r="6"/></g>
      <g fill="#ff554d"><circle cx="314" cy="66" r="6"/><circle cx="353" cy="112" r="6"/><circle cx="331" cy="143" r="7"/></g>
      <path fill="#d6eeee" d="M0 190Q60 160 147 174T307 174T440 190Z"/>
      <path d="M222 165L253 176" fill="none" stroke="#55737c" strokeWidth="17" strokeLinecap="round"/>
      <g className="rp-mitten">
        <path d="M163 170Q123 172 112 137" fill="none" stroke="#55737c" strokeWidth="17" strokeLinecap="round"/>
        <path d="M101 143Q78 124 92 112Q102 105 111 121Q114 107 122 115Q129 127 115 140" fill="url(#rp-xmas-red)"/>
        <path d="M102 145l17-9" stroke="white" strokeWidth="10" strokeLinecap="round"/>
      </g>
      <rect x="153" y="138" width="81" height="58" rx="26" fill="url(#rp-xmas-shell)"/>
      <path d="M174 153l-6 34h16l5-32" fill="#bc1530"/>
      <rect x="155" y="137" width="78" height="20" rx="10" fill="url(#rp-xmas-red)"/>
      <g transform="rotate(-6 190 104)">
        <rect x="126" y="92" width="132" height="34" rx="14" fill="#799ca7"/>
        <rect x="134" y="69" width="116" height="76" rx="32" fill="url(#rp-xmas-shell)"/>
        <rect x="145" y="82" width="94" height="51" rx="24" fill="url(#rp-xmas-glass)"/>
        <path d="M154 97Q160 87 173 87h28" stroke="#ccfcff" opacity=".45" strokeLinecap="round" strokeWidth="3" fill="none"/>
        <path d="M159 118h7m52 0h7" stroke="#ff9a90" strokeLinecap="round" strokeWidth="4"/>
        <g className="rp-gaze">
          <path className="rp-eyes" d="M170 101v11m43-11v11" stroke="#76ffdf" strokeWidth="9" strokeLinecap="round"/>
        </g>
        <path d="M185 116q7 8 14 0" stroke="#76ffdf" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <path d="M142 73Q145 24 186 17Q231 8 254 47L223 38L242 76Z" fill="url(#rp-xmas-red)"/>
        <path d="M155 49Q164 30 185 26" fill="none" stroke="#ff9382" strokeLinecap="round" strokeWidth="4"/>
        <path d="M218 33q-8 11-6 26l16-12z" fill="#b91738"/>
        <rect x="131" y="60" width="120" height="23" rx="11" fill="url(#rp-xmas-shell)"/>
        <circle cx="254" cy="47" r="15" fill="url(#rp-xmas-shell)"/>
      </g>
      <g transform="translate(208 172) scale(.7)">
        <circle r="13" fill="#538087"/><circle r="9" fill="#1b4248"/><circle r="5" fill="#83fbd0"/>
      </g>
      <g className="rp-presents">
        <use href="#rp-xmas-gift" transform="translate(74 155) scale(.85)"/>
        <use href="#rp-xmas-gift" transform="translate(254 142) scale(1.15)"/>
        <use href="#rp-xmas-gift" transform="translate(311 158) scale(.76)"/>
      </g>
    </svg>
  );
}
