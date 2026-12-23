import React from 'react';

function ReBotRS() {
  return (
    <g>
      <defs>
        <linearGradient id="rp-rs-motor">
          <stop stopColor="#111820"/><stop offset=".35" stopColor="#505660"/>
          <stop offset=".65" stopColor="#20242b"/><stop offset="1" stopColor="#080d12"/>
        </linearGradient>
        <linearGradient id="rp-rs-metal" x2=".8" y2="1">
          <stop stopColor="#a2a9ad"/><stop offset=".32" stopColor="#f5f4eb"/>
          <stop offset=".64" stopColor="#b6bcbf"/><stop offset="1" stopColor="#727d85"/>
        </linearGradient>
        <g id="rp-rs-joint">
          <circle r="13" fill="url(#rp-rs-metal)" stroke="#6f777e"/>
          <circle r="9" fill="url(#rp-rs-metal)" stroke="#919999"/>
          <path d="M-10 0q0-9 10-10" stroke="white" fill="none"/>
        </g>
      </defs>

      {/* Base and shoulder motor */}
      <rect x="20" y="182" width="86" height="8" rx="3" fill="#222932" stroke="#9aa5ae"/>
      <rect x="40" y="154" width="45" height="30" rx="4" fill="url(#rp-rs-motor)" stroke="#879099"/>
      <path d="M41 156h43v5H41z" fill="url(#rp-rs-metal)"/>
      <path d="M48 166v11m4-11v11m4-11v11" stroke="#141821" strokeWidth="2"/>
      <circle cx="75" cy="172" r="2.5" fill="#d2f14a"/>
      <path d="M43 156l4-25h29l7 25z" fill="url(#rp-rs-metal)" stroke="#787f84"/>
      <path d="M51 152l5-9 8 9zm15-8h8l2 8z" fill="#343d46"/>

      {/* Lower link and elbow */}
      <g transform="translate(23 79) rotate(55)">
        <rect x="0" y="-14" width="67" height="28" rx="8" fill="#2e343c" stroke="#9da3aa"/>
        <path d="M8-13h48v5H8zm0 21h48v5H8z" fill="url(#rp-rs-metal)"/>
        <path d="M17-6h31l4 12H21z" fill="#c6e93d"/>
        <path d="M23-3l2 6m3-6 2 6m3-6 2 6" stroke="#39402d" strokeWidth="2"/>
      </g>
      <use href="#rp-rs-joint" x="62" y="134"/>
      <path d="M13 73l21-36 22 13-22 36z" fill="url(#rp-rs-metal)" stroke="#879099"/>
      <path d="M26 64l6-10 6 9zm4 4h11l-5 9z" fill="#323c45"/>
      <use href="#rp-rs-joint" x="23" y="79"/>

      {/* Counter-rotate the wrist as the elbow lifts the present. */}
      <g className="rp-rs-link">
        <g transform="translate(45 44) rotate(20)">
          <rect y="-13" width="67" height="26" rx="6" fill="#30373f" stroke="#8d9599"/>
          <rect x="9" y="-12" width="49" height="16" rx="4" fill="#d4ef49"/>
          <path d="M21-7l4 3-4 3zm6 0 4 3-4 3zm6 0 4 3-4 3z" fill="#313931"/>
          <path d="M3 10h59" stroke="#919da4" strokeWidth="3"/>
        </g>
        <g className="rp-rs-wrist">
          <rect x="121" y="43" width="26" height="53" rx="5" fill="url(#rp-rs-motor)" stroke="#979fa4"/>
          <path d="M103 53l47 6v7l-20 1-18 12z" fill="url(#rp-rs-metal)" stroke="#879099"/>
          <path d="M116 58l12 3-10 6z" fill="#323c45"/>
          <rect x="119" y="83" width="30" height="12" rx="3" fill="#c2e435"/>
          <use className="rp-rs-present" href="#rp-xmas-gift" transform="translate(110 134)"/>
          <path d="M123 93l-6 10 4 15 9 4 2-6-5-3-1-9 6-10zm22 0 6 10-4 15-9 4-2-6 5-3 1-9-6-10z"
            fill="#182027" stroke="#54606a" strokeLinejoin="round"/>
          <path d="M119 100l6-9m24 9-6-9" stroke="#badd2b" strokeWidth="5" strokeLinecap="round"/>
          <use href="#rp-rs-joint" x="108" y="67"/>
        </g>
      </g>
      <use href="#rp-rs-joint" x="45" y="44"/>
    </g>
  );
}

export default function Workshop() {
  return (
    <svg aria-hidden="true" className="rp-workshop" viewBox="0 0 440 190">
      <defs>
        <radialGradient id="rp-xmas-glow">
          <stop stopColor="#ffcf66" stopOpacity=".65"/><stop offset="1" stopColor="#ffcf66" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="rp-mini-shell" cx=".36" cy=".24" r=".8">
          <stop stopColor="#fffef9"/><stop offset=".63" stopColor="#f5f6f2"/>
          <stop offset=".87" stopColor="#d8e3e6"/><stop offset="1" stopColor="#abbac4"/>
        </radialGradient>
        <radialGradient id="rp-mini-lens" cx=".36" cy=".28" r=".75">
          <stop stopColor="#7598aa"/><stop offset=".5" stopColor="#253444"/><stop offset="1" stopColor="#060f1c"/>
        </radialGradient>
        <g id="rp-mini-antenna" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 0V-48" strokeWidth="1.7"/>
          <path d="M0-3l-3-2 6-2-6-2 6-2-6-2 6-2-3-2" strokeWidth="2" fill="none"/>
          <path d="M0-40v-10" strokeWidth="3.6"/>
        </g>
        <g id="rp-mini-optic">
          <circle r="11.7" fill="url(#rp-mini-lens)"/>
          <circle r="7.2" fill="#090f19" stroke="#476072" strokeWidth=".85"/>
          <circle cx="-3" cy="-3.5" r="3" fill="white"/>
          <circle cx="4" cy="3" r="1.5" fill="#b8e7f8"/>
        </g>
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
      <use href="#rp-xmas-spark" x="17" y="36"/><use href="#rp-xmas-spark" x="143" y="34"/>
      <use href="#rp-xmas-spark" x="308" y="67"/><use href="#rp-xmas-spark" x="420" y="55"/>
      <g fill="#89cfcc">
        <circle cx="88" cy="22" r="3"/><circle cx="327" cy="31" r="3"/>
        <circle cx="160" cy="55" r="2"/><circle cx="119" cy="24" r="2"/>
      </g>
      <g transform="translate(50 0)">
        <use href="#rp-xmas-pine" transform="translate(366 104) scale(.6)"/>
        <use href="#rp-xmas-pine" transform="translate(326 26) scale(1.25)"/>
        <circle cx="326" cy="27" r="36" fill="url(#rp-xmas-glow)"/>
        <path d="M285 82Q339 101 354 65M276 123Q314 141 378 118" fill="none" stroke="#ffdd88" strokeWidth="2" strokeLinecap="round"/>
        <path fill="#ffcb59" d="M326 4l6 13 15 2-11 10 3 15-13-7-13 7 3-15-11-10 15-2z"/>
        <g fill="#ffce5a"><circle cx="343" cy="72" r="5"/><circle cx="306" cy="111" r="6"/><circle cx="367" cy="153" r="6"/></g>
        <g fill="#ff554d"><circle cx="314" cy="66" r="6"/><circle cx="353" cy="112" r="6"/><circle cx="331" cy="143" r="7"/></g>
      </g>
      <path fill="#d6eeee" d="M0 190Q60 160 147 174T307 174T440 190Z"/>
      <ReBotRS />
      <g transform="translate(45 0)">
        {/* Reachy Mini's tapered base, neck and knitted scarf */}
        <path d="M171 120v28m17-28v28m17-28v28" stroke="#667984" strokeWidth="5"/>
        <path d="M129 191q5-48 41-55h40q36 7 41 55" fill="url(#rp-mini-shell)" stroke="#bdcdd1"/>
        <path d="M156 141l-10 38 18 4 10-38" fill="#c81e36"/>
        <path d="M148 171l18 4m-16-10 18 4" stroke="#ffe4ac" strokeWidth="3"/>
        <path d="M154 139q36 10 72 0" stroke="#9d1d2a" strokeLinecap="round" strokeWidth="15"/>
        <path d="M154 136q36 10 72 0" stroke="url(#rp-xmas-red)" strokeLinecap="round" strokeWidth="13"/>
        <path d="M215 132l2 12m3-13 2 12" stroke="#ffe2ac" strokeWidth="2.5"/>
        <g transform="rotate(-6 190 99)">
          <g className="rp-mini-head">
            <g transform="translate(145 62) rotate(-9)">
              <g className="rp-mini-antenna"><use href="#rp-mini-antenna"/></g>
            </g>
            <g transform="translate(235 62) rotate(9)">
              <g className="rp-mini-antenna"><use href="#rp-mini-antenna"/></g>
            </g>
            <rect x="128" y="57" width="124" height="76" rx="26" fill="url(#rp-mini-shell)" stroke="#b8cbd0"/>
            <path d="M134 87q0-21 22-24" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round"/>
            <g transform="translate(190 96)">
              <rect x="-26" y="-3.8" width="52" height="7.6" rx="3" fill="#18222e"/>
              <circle r="1.5" fill="#8a9aa4"/>
              <g fill="#101721" stroke="#293645" strokeWidth="2">
                <circle cx="-26" r="18"/>
                <circle cx="27" r="14.6"/>
              </g>
              <g className="rp-gaze">
                <g className="rp-eyes">
                  <use href="#rp-mini-optic" x="-26"/>
                  <use href="#rp-mini-optic" transform="translate(27 0) scale(.79)"/>
                </g>
              </g>
            </g>
            <path d="M151 61Q165 6 199 13Q218 15 224 39L212 36L225 61Z" fill="url(#rp-xmas-red)"/>
            <path d="M166 38q8-14 21-17" fill="none" stroke="#ff9480" strokeLinecap="round" strokeWidth="4"/>
            <path d="M208 25q-5 14 9 24l-3-14z" fill="#ae1b33"/>
            <rect x="146" y="50" width="86" height="16" rx="8" fill="url(#rp-mini-shell)" stroke="#d5e2e5"/>
            <circle cx="223" cy="36" r="10" fill="url(#rp-mini-shell)" stroke="#d5e2e5"/>
          </g>
        </g>
        <g className="rp-presents">
          <use href="#rp-xmas-gift" transform="translate(254 142) scale(1.15)"/>
          <use href="#rp-xmas-gift" transform="translate(311 158) scale(.76)"/>
        </g>
      </g>
    </svg>
  );
}
