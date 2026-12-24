import React from 'react';

const seeedLogo = 'https://files.seeedstudio.com/wiki/wiki-platform/SeeedStudio.png';

function ReBotRS() {
  return (
    <g transform="translate(-26 32) scale(.28)" strokeLinejoin="round">
      <defs>
        <linearGradient id="rp-rs-motor">
          <stop stopColor="#181b20"/><stop offset=".18" stopColor="#484a49"/>
          <stop offset=".48" stopColor="#0b0d10"/><stop offset=".84" stopColor="#393a40"/>
          <stop offset="1" stopColor="#16181d"/>
        </linearGradient>
        <linearGradient id="rp-rs-metal" x2=".65" y2="1">
          <stop stopColor="#fffef7"/><stop offset=".32" stopColor="#d1d1c9"/>
          <stop offset=".65" stopColor="#888d90"/><stop offset="1" stopColor="#c3c2bc"/>
        </linearGradient>
        <linearGradient id="rp-rs-lime" x2=".2" y2="1">
          <stop stopColor="#ffffa4"/><stop offset=".5" stopColor="#e6ef4f"/><stop offset="1" stopColor="#bacc26"/>
        </linearGradient>
        <g id="rp-rs-hub">
          <ellipse rx="23" ry="29" fill="#55585a"/>
          <ellipse cx="4" cy="-2" rx="21" ry="27" fill="url(#rp-rs-metal)" stroke="#eef0e9" strokeWidth="2"/>
          <path d="M4-2l-18-10q3-10 12-15zm0 0 17 15q-6 12-15 12z" fill="#fff" opacity=".34"/>
        </g>
      </defs>

      {/* Mounting plate and ventilated base */}
      <path d="M322 538l112-9 187 11v12l-119 10-180-11z" fill="#1b1d23" stroke="#838789" strokeWidth="3"/>
      <path d="M322 538l111-9 188 11-119 9z" fill="#686e72"/>
      <path d="M401 451h139v91q-68 9-139-1z" fill="url(#rp-rs-motor)" stroke="#8f9396" strokeWidth="4"/>
      <path d="M499 484l8-10m-8 26 20-26m-20 42 26-34m-19 41 19-25m-7 25 7-9m-96-28 9 12m-21-12 9 12"
        stroke="#101216" strokeWidth="5"/>
      <path d="M401 453h139v12H401z" fill="url(#rp-rs-metal)"/>

      {/* Shoulder, lower arm and elbow */}
      <path d="M393 329q7-16 25-17h68v109h-73q-32-8-20-92z" fill="url(#rp-rs-motor)" stroke="#797c7c" strokeWidth="4"/>
      <path d="M451 320l121-124 59-1 35 34-158 139z" fill="#282b2d" stroke="#93999a" strokeWidth="5"/>
      <path d="M484 289l106-95 17 9-96 93z" fill="#565b5c"/>
      <path d="M527 316l39-37 7-18 29-27 12 19-75 76z" fill="url(#rp-rs-lime)"/>
      <path d="M535 301l-2-10m9 4-3-12m11 6-5-15m13 9-6-15m12 8-4-11" stroke="#e1ea4c" strokeWidth="4"/>
      <path d="M400 396l66 8-5-48q-6-26 24-36l32-31 25 39-30 31 29 94H401z" fill="url(#rp-rs-metal)" stroke="#777d81" strokeWidth="4"/>
      <path d="M472 397h47l-25 25zm-62 15 39 24h-36zm63 0 21 24h-20zm32 21 15-16 7 17z" fill="#343a3c"/>
      <use href="#rp-rs-hub" x="484" y="367"/>
      <path d="M544 110l96-30-3 76q47-22 51 49-2 47-52 39l-17 13-27-35 16-14-59-62z" fill="url(#rp-rs-metal)" stroke="#8e9291" strokeWidth="4"/>
      <path d="M534 125l48-16 85 98-32 29z" fill="url(#rp-rs-motor)"/>

      {/* Rotate at the upper pivot and keep the gripper level at the wrist. */}
      <g className="rp-rs-link">
        <path d="M409 166l148-63 46 8-22 44-126 63z" fill="#323331" stroke="#808789" strokeWidth="4"/>
        <g transform="translate(532 148) rotate(-23)">
          <rect x="-52" y="-17" width="104" height="34" rx="5" fill="url(#rp-rs-lime)"/>
          <image href={seeedLogo} x="-51" y="-11" width="102" height="22" filter="brightness(0)"/>
        </g>
        <path d="M407 163l70-17 18 55-58 27z" fill="url(#rp-rs-metal)" stroke="#8d8e8e" strokeWidth="3"/>
        <g className="rp-rs-wrist">
          <path d="M196 322q0 28 9 39" stroke="#ffce68" strokeWidth="10" fill="none"/>
          <use className="rp-rs-present" href="#rp-xmas-gift" transform="translate(125 392) scale(3.3)"/>
          <path d="M221 250l130-65 33 80-146 59z" fill="url(#rp-rs-motor)" stroke="#777c77" strokeWidth="4"/>
          <path d="M202 267l133-58 7 14-114 57z" fill="#fff" opacity=".19"/>
          <path d="M168 276l18-27 43-6 14 26 53 2-11 40-79 13-39-13z" fill="url(#rp-rs-lime)"/>
          <path d="M147 282l41-1 39-12 22 62-111 5-16-10z" fill="#12161a"/>
          <path d="M121 335v-11l35-43h53l-23 50z" fill="#33373a" stroke="#696e70" strokeWidth="3"/>
          <path d="M146 328l11-18m-1 18 14-24m-3 24 11-18" stroke="#11161c" strokeWidth="4"/>
          <path d="M119 287l38-12 1 16-30 21zm111-9 46-7-9 38-33-8z" fill="url(#rp-rs-metal)"/>
          <path d="M239 224l28-9q51 13 48 75l-23 11q9-58-53-77z" fill="url(#rp-rs-lime)"/>
          <path d="M364 179l19 87-13 3-26-86z" fill="url(#rp-rs-metal)"/>
          <g transform="rotate(-16 305 182)">
            <rect x="266" y="109" width="84" height="76" rx="8" fill="url(#rp-rs-motor)" stroke="#838788" strokeWidth="3"/>
            <ellipse cx="308" cy="110" rx="42" ry="9" fill="#929697"/>
            <path d="M260 172h115v16H260z" fill="url(#rp-rs-metal)"/>
          </g>
          <path fillRule="evenodd" d="M360 159l61-24 40 49q24 37-4 50-26 12-46-15zm25 7 26-9-6 25zm37 13 4-25 20 17z"
            fill="url(#rp-rs-metal)" stroke="#747a7e" strokeWidth="3"/>
          <use href="#rp-rs-hub" x="440" y="205"/>
        </g>
      </g>
      <path fillRule="evenodd" d="M585 150q-18-46 20-54 21-6 39 26l40 61q15 37-16 44-24 6-43-23zm25 9 20-9-3 30zm26 19 4-29 18 20z"
        fill="url(#rp-rs-metal)" stroke="#767c81" strokeWidth="4"/>
      <use href="#rp-rs-hub" x="602" y="125"/>
      <use href="#rp-rs-hub" x="661" y="199"/>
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
      <image className="rp-seeed-logo" href={seeedLogo} x="16" y="12" width="128" height="28"/>
      <use href="#rp-xmas-spark" x="12" y="28"/><use href="#rp-xmas-spark" x="148" y="28"/>
      <use href="#rp-xmas-spark" x="308" y="67"/><use href="#rp-xmas-spark" x="420" y="55"/>
      <g fill="#89cfcc">
        <circle cx="327" cy="31" r="3"/>
        <circle cx="160" cy="55" r="2"/><circle cx="96" cy="46" r="2"/>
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
