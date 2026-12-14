import { useState } from 'react'

/**
 * Avatar scenes for the About, Projects and Awards pages.
 * Same character as the home intro. Converted from the avatar-scenes mockup.
 * Purely decorative: hidden from screen readers. Animations in portal-theme.css
 * (the scene-* classes) stop when reduced motion is on.
 */
const scenes = {
  about: (
    <>
      <g className="scene-breathe"><circle cx="200" cy="84" r="34" fill="#141414"/>
      <rect x="176" y="108" width="48" height="9" rx="4.5" fill="#facc15"/>
      <ellipse cx="200" cy="200" rx="116" ry="110" fill="#141414"/>
      <rect x="174" y="320" width="52" height="70" rx="10" fill="#f1bea2"/>
      <path d="M30,460 C40,400 110,372 200,372 C290,372 360,400 370,460 Z" fill="#1c1c1c"/>
      <path d="M152,377 Q200,422 248,377" fill="none" stroke="#efe6d6" strokeWidth="12" strokeLinecap="round"/>
      <circle cx="95" cy="252" r="20" fill="#ffd5bd"/><circle cx="305" cy="252" r="20" fill="#ffd5bd"/>
      <path d="M98,242 Q88,252 98,262" fill="none" stroke="#eeac8e" strokeWidth="3" strokeLinecap="round"/>
      <path d="M302,242 Q312,252 302,262" fill="none" stroke="#eeac8e" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="200" cy="240" rx="106" ry="118" fill="#ffd5bd"/>
      <path fill="#141414" d="M94,238 C86,150 132,98 200,98 C268,98 314,150 306,238 C300,214 294,198 284,190 L274,200 L266,184 L254,200 L244,182 L230,198 L220,180 L206,196 L196,178 L184,196 L172,180 L160,198 L148,184 L136,198 L126,190 C110,198 100,214 94,238 Z"/>
      <path d="M150,126 Q185,108 228,114" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="5" strokeLinecap="round"/>
      <path d="M104,226 Q94,290 110,346" fill="none" stroke="#141414" strokeWidth="4" strokeLinecap="round"/>
      <path d="M296,226 Q306,290 290,346" fill="none" stroke="#141414" strokeWidth="4" strokeLinecap="round"/>
      <g className="scene-blink"><ellipse cx="160" cy="242" rx="9" ry="10.5" fill="#141414"/>
      <circle cx="163" cy="238" r="3" fill="#fff"/></g>
      <path d="M151,236 L144,231" stroke="#141414" strokeWidth="3" strokeLinecap="round"/><g className="scene-blink"><ellipse cx="240" cy="242" rx="9" ry="10.5" fill="#141414"/>
      <circle cx="243" cy="238" r="3" fill="#fff"/></g>
      <path d="M249,236 L256,231" stroke="#141414" strokeWidth="3" strokeLinecap="round"/>
      <g fill="#ff8fa3" opacity="0.45"><ellipse cx="140" cy="284" rx="16" ry="9"/><ellipse cx="260" cy="284" rx="16" ry="9"/></g>
      <path d="M195,272 Q200,279 205,272" fill="none" stroke="#e09e80" strokeWidth="3" strokeLinecap="round"/>
      <path d="M178,298 Q200,334 222,298 Z" fill="#8a3b2e"/>
      <path d="M188,316 Q200,308 212,316 Q200,326 188,316 Z" fill="#ff8fa3"/><path d="M172,382 L192,432 M228,382 L208,432" stroke="#2563eb" strokeWidth="7" strokeLinecap="round"/>
      <rect x="176" y="428" width="48" height="34" rx="5" fill="#fff" stroke="#141414" strokeWidth="2.5"/>
      <rect x="183" y="435" width="14" height="14" rx="3" fill="#2563eb"/>
      <path d="M202,439 L217,439 M202,447 L213,447" stroke="#141414" strokeWidth="2.5" strokeLinecap="round"/><path d="M356,386 Q366,330 344,282" fill="none" stroke="#ffd5bd" strokeWidth="34" strokeLinecap="round"/>
      <path d="M292,430 Q336,416 356,382" fill="none" stroke="#1c1c1c" strokeWidth="46" strokeLinecap="round"/><g transform="translate(342,280) rotate(10)"><g className="scene-wave">
      <rect x="-21" y="-50" width="10" height="32" rx="5" fill="#ffd5bd"/><rect x="-10" y="-50" width="10" height="32" rx="5" fill="#ffd5bd"/><rect x="1" y="-50" width="10" height="32" rx="5" fill="#ffd5bd"/><rect x="12" y="-50" width="10" height="32" rx="5" fill="#ffd5bd"/><ellipse cx="0" cy="-8" rx="25" ry="24" fill="#ffd5bd"/>
      <ellipse cx="-26" cy="-6" rx="8" ry="15" transform="rotate(-35 -26 -6)" fill="#ffd5bd"/>
      <path d="M-10,0 Q0,6 10,0" fill="none" stroke="#eeac8e" strokeWidth="2.5" strokeLinecap="round"/></g></g><path className="scene-wave-lines" d="M392,214 Q404,236 396,262 M412,204 Q428,236 416,272" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round"/><g transform="translate(-102,70)"><g className="scene-bob">
      <rect x="0" y="0" width="202" height="56" rx="18" fill="#fff" stroke="#141414" strokeWidth="3"/>
      <path d="M150,54 L194,80 L176,54" fill="#fff" stroke="#141414" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M151,52 L175,52" stroke="#fff" strokeWidth="5"/>
      <text x="101.0" y="37" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="24" fill="#141414">{"hi, i'm kahlen!"}</text></g></g></g>
    </>
  ),
  projects: (
    <>
      <g className="scene-breathe"><circle cx="200" cy="84" r="34" fill="#141414"/>
      <rect x="176" y="108" width="48" height="9" rx="4.5" fill="#facc15"/>
      <ellipse cx="200" cy="200" rx="116" ry="110" fill="#141414"/>
      <rect x="174" y="320" width="52" height="70" rx="10" fill="#f1bea2"/>
      <path d="M30,460 C40,400 110,372 200,372 C290,372 360,400 370,460 Z" fill="#1c1c1c"/>
      <path d="M152,377 Q200,422 248,377" fill="none" stroke="#efe6d6" strokeWidth="12" strokeLinecap="round"/>
      <circle cx="95" cy="252" r="20" fill="#ffd5bd"/><circle cx="305" cy="252" r="20" fill="#ffd5bd"/>
      <path d="M98,242 Q88,252 98,262" fill="none" stroke="#eeac8e" strokeWidth="3" strokeLinecap="round"/>
      <path d="M302,242 Q312,252 302,262" fill="none" stroke="#eeac8e" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="200" cy="240" rx="106" ry="118" fill="#ffd5bd"/>
      <path fill="#141414" d="M94,238 C86,150 132,98 200,98 C268,98 314,150 306,238 C300,214 294,198 284,190 L274,200 L266,184 L254,200 L244,182 L230,198 L220,180 L206,196 L196,178 L184,196 L172,180 L160,198 L148,184 L136,198 L126,190 C110,198 100,214 94,238 Z"/>
      <path d="M150,126 Q185,108 228,114" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="5" strokeLinecap="round"/>
      <path d="M104,226 Q94,290 110,346" fill="none" stroke="#141414" strokeWidth="4" strokeLinecap="round"/>
      <path d="M296,226 Q306,290 290,346" fill="none" stroke="#141414" strokeWidth="4" strokeLinecap="round"/>
      <g className="scene-blink"><ellipse cx="160" cy="250" rx="9" ry="10.5" fill="#141414"/>
      <circle cx="163" cy="246" r="3" fill="#fff"/></g>
      <path d="M151,244 L144,239" stroke="#141414" strokeWidth="3" strokeLinecap="round"/><g className="scene-blink"><ellipse cx="240" cy="250" rx="9" ry="10.5" fill="#141414"/>
      <circle cx="243" cy="246" r="3" fill="#fff"/></g>
      <path d="M249,244 L256,239" stroke="#141414" strokeWidth="3" strokeLinecap="round"/>
      <g fill="#ff8fa3" opacity="0.45"><ellipse cx="140" cy="284" rx="16" ry="9"/><ellipse cx="260" cy="284" rx="16" ry="9"/></g>
      <path d="M195,272 Q200,279 205,272" fill="none" stroke="#e09e80" strokeWidth="3" strokeLinecap="round"/>
      <path d="M180,302 Q200,318 220,302" fill="none" stroke="#8a3b2e" strokeWidth="4" strokeLinecap="round"/><rect x="72" y="338" width="256" height="150" rx="16" fill="#e4e4e7" stroke="#141414" strokeWidth="3.5"/>
      <path d="M72,352 Q200,342 328,352" fill="none" stroke="#fff" strokeWidth="4" opacity="0.7"/><circle cx="150" cy="385" r="16" fill="#facc15" stroke="#141414" strokeWidth="2.5"/><rect x="230" y="370" width="40" height="26" rx="6" fill="#f9a8d4" stroke="#141414" strokeWidth="2.5" transform="rotate(8 250 383)"/><text x="250" y="389" textAnchor="middle" fontFamily="Outfit" fontWeight="700" fontSize="13" fill="#141414" transform="rotate(8 250 383)">&lt;/&gt;</text><rect x="178" y="416" width="44" height="22" rx="11" fill="#bbf7d0" stroke="#141414" strokeWidth="2.5"/><text x="200" y="432" textAnchor="middle" fontFamily="Outfit" fontWeight="700" fontSize="12" fill="#141414">py</text><g transform="translate(92,338) rotate(-10)">
      <rect x="-26" y="-24" width="52" height="46" rx="18" fill="#ffd5bd"/>
      <path d="M-12,-24 L-12,-6 M2,-24 L2,-6 M16,-24 L16,-6" stroke="#eeac8e" strokeWidth="2.5" strokeLinecap="round"/>
      <ellipse cx="-22" cy="6" rx="9" ry="13" fill="#f1bea2"/></g><g transform="translate(308,338) rotate(10)">
      <rect x="-26" y="-24" width="52" height="46" rx="18" fill="#ffd5bd"/>
      <path d="M-12,-24 L-12,-6 M2,-24 L2,-6 M16,-24 L16,-6" stroke="#eeac8e" strokeWidth="2.5" strokeLinecap="round"/>
      <ellipse cx="-22" cy="6" rx="9" ry="13" fill="#f1bea2"/></g><g transform="translate(372,368)">
      <path className="scene-steam" d="M10,-20 Q2,-34 10,-48 Q18,-62 10,-76" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
      <path className="scene-steam" style={{ animationDelay: '.8s' }} d="M30,-20 Q22,-34 30,-48 Q38,-62 30,-76" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
      <rect x="-6" y="-14" width="54" height="66" rx="10" fill="#fff" stroke="#141414" strokeWidth="3"/>
      <path d="M48,2 Q72,6 66,26 Q62,40 48,38" fill="none" stroke="#141414" strokeWidth="5"/>
      <text x="21" y="27" textAnchor="middle" fontFamily="Outfit" fontWeight="900" fontSize="18" fill="#2563eb">C:\</text></g></g>
    </>
  ),
  awards: (
    <>
      <g className="scene-breathe"><circle cx="200" cy="84" r="34" fill="#141414"/>
      <rect x="176" y="108" width="48" height="9" rx="4.5" fill="#facc15"/>
      <ellipse cx="200" cy="200" rx="116" ry="110" fill="#141414"/>
      <rect x="174" y="320" width="52" height="70" rx="10" fill="#f1bea2"/>
      <path d="M30,460 C40,400 110,372 200,372 C290,372 360,400 370,460 Z" fill="#1c1c1c"/>
      <path d="M152,377 Q200,422 248,377" fill="none" stroke="#efe6d6" strokeWidth="12" strokeLinecap="round"/>
      <circle cx="95" cy="252" r="20" fill="#ffd5bd"/><circle cx="305" cy="252" r="20" fill="#ffd5bd"/>
      <path d="M98,242 Q88,252 98,262" fill="none" stroke="#eeac8e" strokeWidth="3" strokeLinecap="round"/>
      <path d="M302,242 Q312,252 302,262" fill="none" stroke="#eeac8e" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="200" cy="240" rx="106" ry="118" fill="#ffd5bd"/>
      <path fill="#141414" d="M94,238 C86,150 132,98 200,98 C268,98 314,150 306,238 C300,214 294,198 284,190 L274,200 L266,184 L254,200 L244,182 L230,198 L220,180 L206,196 L196,178 L184,196 L172,180 L160,198 L148,184 L136,198 L126,190 C110,198 100,214 94,238 Z"/>
      <path d="M150,126 Q185,108 228,114" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="5" strokeLinecap="round"/>
      <path d="M104,226 Q94,290 110,346" fill="none" stroke="#141414" strokeWidth="4" strokeLinecap="round"/>
      <path d="M296,226 Q306,290 290,346" fill="none" stroke="#141414" strokeWidth="4" strokeLinecap="round"/>
      <path d="M147,246 Q160,230 173,246" fill="none" stroke="#141414" strokeWidth="6" strokeLinecap="round"/>
      <path d="M227,246 Q240,230 253,246" fill="none" stroke="#141414" strokeWidth="6" strokeLinecap="round"/>
      <g fill="#ff8fa3" opacity="0.7"><ellipse cx="140" cy="284" rx="16" ry="9"/><ellipse cx="260" cy="284" rx="16" ry="9"/></g>
      <path d="M195,272 Q200,279 205,272" fill="none" stroke="#e09e80" strokeWidth="3" strokeLinecap="round"/>
      <path d="M176,298 Q200,328 224,298 Z" fill="#8a3b2e"/><path d="M182,300 L218,300" stroke="#fff" strokeWidth="5" strokeLinecap="round"/><path d="M168,380 L196,438 M232,380 L204,438" stroke="#2563eb" strokeWidth="12" strokeLinecap="butt"/>
      <circle cx="200" cy="442" r="24" fill="#facc15" stroke="#b45309" strokeWidth="4"/>
      <path d="M200,428 L204,438 L215,439 L207,446 L209,457 L200,451 L191,457 L193,446 L185,439 L196,438 Z" fill="#b45309"/><path d="M358,392 Q382,330 372,262" fill="none" stroke="#ffd5bd" strokeWidth="34" strokeLinecap="round"/>
      <path d="M292,430 Q338,418 358,388" fill="none" stroke="#1c1c1c" strokeWidth="46" strokeLinecap="round"/><g transform="translate(372,90)"><g className="scene-lift">
      <path d="M-6,150 L6,150 L10,206 L-10,206 Z" fill="#eab308" stroke="#141414" strokeWidth="3"/>
      <rect x="-34" y="204" width="68" height="20" rx="5" fill="#141414"/>
      <path d="M-50,66 L50,66 Q52,150 0,154 Q-52,150 -50,66 Z" fill="#facc15" stroke="#141414" strokeWidth="3.5"/>
      <path d="M-50,80 Q-84,82 -76,114 Q-70,134 -42,128 M50,80 Q84,82 76,114 Q70,134 42,128" fill="none" stroke="#141414" strokeWidth="7" strokeLinecap="round"/>
      <path d="M-30,82 Q-34,118 -14,136" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".7"/>
      <text x="0" y="122" textAnchor="middle" fontFamily="Outfit" fontWeight="900" fontSize="30" fill="#b45309">#1</text>
      </g></g><g transform="translate(372,268) rotate(0)"><g>
      <rect x="-21" y="-50" width="10" height="32" rx="5" fill="#ffd5bd"/><rect x="-10" y="-50" width="10" height="32" rx="5" fill="#ffd5bd"/><rect x="1" y="-50" width="10" height="32" rx="5" fill="#ffd5bd"/><rect x="12" y="-50" width="10" height="32" rx="5" fill="#ffd5bd"/><ellipse cx="0" cy="-8" rx="25" ry="24" fill="#ffd5bd"/>
      <ellipse cx="-26" cy="-6" rx="8" ry="15" transform="rotate(-35 -26 -6)" fill="#ffd5bd"/>
      <path d="M-10,0 Q0,6 10,0" fill="none" stroke="#eeac8e" strokeWidth="2.5" strokeLinecap="round"/></g></g><g transform="translate(-40,120) scale(1.4)"><path className="scene-twinkle" style={{ animationDelay: '0s' }}
       d="M0,-18 Q3,-3 18,0 Q3,3 0,18 Q-3,3 -18,0 Q-3,-3 0,-18 Z" fill="#facc15"/></g><g transform="translate(470,60) scale(1.0)"><path className="scene-twinkle" style={{ animationDelay: '0.6s' }}
       d="M0,-18 Q3,-3 18,0 Q3,3 0,18 Q-3,3 -18,0 Q-3,-3 0,-18 Z" fill="#fff"/></g><g transform="translate(-80,300) scale(0.9)"><path className="scene-twinkle" style={{ animationDelay: '1.1s' }}
       d="M0,-18 Q3,-3 18,0 Q3,3 0,18 Q-3,3 -18,0 Q-3,-3 0,-18 Z" fill="#fff"/></g><g transform="translate(500,280) scale(1.3)"><path className="scene-twinkle" style={{ animationDelay: '0.3s' }}
       d="M0,-18 Q3,-3 18,0 Q3,3 0,18 Q-3,3 -18,0 Q-3,-3 0,-18 Z" fill="#facc15"/></g><g transform="translate(40,40) scale(0.8)"><path className="scene-twinkle" style={{ animationDelay: '0.9s' }}
       d="M0,-18 Q3,-3 18,0 Q3,3 0,18 Q-3,3 -18,0 Q-3,-3 0,-18 Z" fill="#fff"/></g><g transform="rotate(30 -20 200)"><rect className="scene-confetti" style={{ animationDelay: '0s' }} x="-20" y="200" width="12" height="6" rx="2" fill="#f9a8d4"/></g><g transform="rotate(-20 90 20)"><rect className="scene-confetti" style={{ animationDelay: '0.5s' }} x="90" y="20" width="12" height="6" rx="2" fill="#bbf7d0"/></g><g transform="rotate(45 300 0)"><rect className="scene-confetti" style={{ animationDelay: '1s' }} x="300" y="0" width="12" height="6" rx="2" fill="#fff"/></g><g transform="rotate(-35 480 180)"><rect className="scene-confetti" style={{ animationDelay: '0.3s' }} x="480" y="180" width="12" height="6" rx="2" fill="#f9a8d4"/></g><g transform="rotate(15 -100 60)"><rect className="scene-confetti" style={{ animationDelay: '0.8s' }} x="-100" y="60" width="12" height="6" rx="2" fill="#facc15"/></g></g>
    </>
  ),
}

// Each scene cropped to its drawing (the mockup used one wide frame for all).
// The bottom edge cuts the body flat at the shirt hem (y = 460).
const viewBoxes = {
  about: '-106 40 546 420',
  projects: '50 40 410 440',
  awards: '-110 30 640 430',
}

// viewBox: optional crop of the scene, e.g. just the avatar without its props
// waveOnClick: the avatar is a button that waves once when clicked
export default function AvatarScene({ scene, className = '', viewBox, waveOnClick = false }) {
  const [waving, setWaving] = useState(false)
  const classes = `avatar-scene avatar-scene--${scene} ${className}${waving ? ' is-waving' : ''}`
  const svg = (
    <svg viewBox={viewBox ?? viewBoxes[scene]} focusable="false" aria-hidden="true">
      {scenes[scene]}
    </svg>
  )

  if (!waveOnClick) {
    return (
      <div className={classes} aria-hidden="true">
        {svg}
      </div>
    )
  }

  return (
    <button
      type="button"
      className={`${classes} avatar-scene--clickable`}
      aria-label="Wave hello"
      onClick={() => setWaving(true)}
      // the wave runs a few times, then stops until the next click
      onAnimationEnd={(e) => {
        if (e.animationName === 'sceneWaveOnce') setWaving(false)
      }}
    >
      {svg}
    </button>
  )
}
