import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { marqueeItems } from '../data.js'
import { asset } from '../asset.js'
import usePageTitle from '../usePageTitle.js'

gsap.registerPlugin(ScrollTrigger)

const floatTags = [
  { depth: 30, badge: 'DEV', text: <>&lt;/&gt;</> },
  { depth: -40, badge: 'AI', text: <><span className="fn">model.fit</span>(X, y)</> },
  { depth: 50, badge: 'PY', text: <>print(<span className="str">"hello world"</span>)</> },
  { depth: -25, badge: 'SQL', text: <><span className="kw">SELECT</span> * <span className="kw">FROM</span> ideas</> },
  { depth: -50, badge: 'DATA', text: <><span className="kw">import</span> pandas <span className="kw">as</span> pd</> },
  { depth: 35, badge: 'BIN', text: <>01001011 <span className="cm">/* 'K' */</span></> },
]

const TYPED_TEXT = '> hello_world.py'

function MarqueeGroup({ hidden }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {marqueeItems.map((item) => (
        <span className="marquee-item" key={item.label}>
          {item.logo ? (
            <img src={asset(item.logo)} alt={hidden ? '' : `${item.label} logo`} className="marquee-logo" />
          ) : (
            <i className={item.icon} style={{ color: item.color }} aria-hidden="true"></i>
          )}
          {item.label}
        </span>
      ))}
    </div>
  )
}

export default function Home() {
  usePageTitle(null)
  const introRef = useRef(null)
  const kickerRef = useRef(null)

  // Scroll-driven "mouth portal" intro (GSAP + ScrollTrigger + Lenis).
  // gsap.context() records every animation made inside it, so ctx.revert()
  // removes them all (and the ScrollTrigger pin) when leaving the page.
  useLayoutEffect(() => {
    const intro = introRef.current
    const kicker = kickerRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      document.body.classList.add('reduced-motion')
      return () => document.body.classList.remove('reduced-motion')
    }

    // Always start the portal from the face. The previous page (or a refresh) can
    // leave the window scrolled down, which would open the page mid-animation.
    window.scrollTo(0, 0)
    ScrollTrigger.clearScrollMemory('manual')

    const lenis = new Lenis({ lerp: 0.1 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    let typingTimer = null
    let snapTimer = null
    let typeStartAt = 1
    let typeResetAt = 0
    let isTyped = false

    const resetTyping = () => {
      clearTimeout(typingTimer)
      isTyped = false
      kicker.textContent = ''
    }

    const startTyping = () => {
      if (isTyped) return
      isTyped = true
      clearTimeout(typingTimer)
      kicker.textContent = ''
      let index = 0
      const typeNext = () => {
        if (index >= TYPED_TEXT.length) return
        kicker.textContent += TYPED_TEXT.charAt(index)
        index++
        const delay = index === 1 ? 140 : index === 2 ? 90 : Math.floor(Math.random() * 30 + 40)
        typingTimer = setTimeout(typeNext, delay)
      }
      typeNext()
    }

    resetTyping()

    let onMouseMove = null

    const ctx = gsap.context(() => {
      gsap.set('#revealScreen', { autoAlpha: 0 })
      gsap.set('.reveal-item', { autoAlpha: 0, y: 60 })
      // Zoom origin = centre of the mouth (200, 298) inside the 400x460 viewBox
      gsap.set('#faceWrap', { transformOrigin: '50% 64.78%' })

      // Entrance pop
      gsap.from('#faceWrap svg', {
        scale: 0.6,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'elastic.out(1, 0.6)',
        delay: 0.15,
        transformOrigin: '50% 60%',
      })

      // Idle blinking
      gsap.timeline({ repeat: -1, repeatDelay: 2.8, delay: 1.5 })
        .to('.eye-g', { scaleY: 0.1, transformOrigin: '50% 50%', duration: 0.08, ease: 'power1.in' })
        .to('.eye-g', { scaleY: 1, duration: 0.12, ease: 'power1.out' })

      // Eyes follow the cursor + parallax code tags
      const lookX = gsap.quickTo('#eyesLook', 'x', { duration: 0.4, ease: 'power3' })
      const lookY = gsap.quickTo('#eyesLook', 'y', { duration: 0.4, ease: 'power3' })
      const tags = gsap.utils.toArray('.float-tag').map((el) => ({
        depth: parseFloat(el.dataset.depth) || 20,
        x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }),
        y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3' }),
      }))

      onMouseMove = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1
        const ny = (e.clientY / window.innerHeight) * 2 - 1
        lookX(nx * 6)
        lookY(ny * 4)
        tags.forEach((t) => {
          t.x(nx * t.depth)
          t.y(ny * t.depth)
        })
      }
      window.addEventListener('mousemove', onMouseMove)

      // The scroll-driven portal
      const portal = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: intro,
          start: 'top top',
          end: () => '+=' + window.innerHeight * 2,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          // Type "> hello_world.py" as soon as the content appears, and clear it
          // again when scrolling back above that point
          onUpdate: (self) => {
            if (self.progress < typeResetAt && isTyped) resetTyping()
            else if (self.progress >= typeStartAt && !isTyped) startTyping()
          },
        },
      })
        // 1. hint fades, smile becomes a small "oh"
        .to('.intro-corner', { autoAlpha: 0, y: 20, duration: 0.3 }, 0)
        .to('#smile', { opacity: 0, duration: 0.1 }, 0.02)
        .to('#mouth', { attr: { rx: 15, ry: 13 }, duration: 0.25, ease: 'power1.out' }, 0.05)
        // 2. the mouth stretches wide open, eyes squint upward
        .to('#mouth', { attr: { rx: 84, ry: 70, cy: 298 }, duration: 0.7, ease: 'power2.in' }, 0.4)
        .to('#face', { attr: { rx: 112, ry: 130, cy: 250 }, duration: 0.7, ease: 'power2.in' }, 0.4)
        .to('#eyesScroll', { y: -28, scaleY: 0.45, svgOrigin: '200 242', duration: 0.6 }, 0.45)
        .to('#cheeks', { y: -18, opacity: 0, duration: 0.5 }, 0.4)
        .to('#nose', { y: -20, opacity: 0, duration: 0.4 }, 0.4)
        .to('.float-tag', { scale: 0, autoAlpha: 0, stagger: 0.04, duration: 0.35, ease: 'back.in(2)' }, 0.45)
        // 3. dive into the mouth
        .to('#faceWrap', { scale: 30, duration: 1, ease: 'power3.in' }, 1.15)
        // Both colours are given: a plain .to() would remember whatever colour the
        // stage had when GSAP first read it, and that can be "transparent" (the
        // black page behind) if the body didn't have its .home class yet
        .fromTo(
          '#introStage',
          { backgroundColor: '#2563eb' },
          { backgroundColor: '#0a0a0a', duration: 0.15, immediateRender: false },
          1.95,
        )
        // 4. black screen with content
        .to('#revealScreen', { autoAlpha: 1, duration: 0.05 }, 2.1)
        .to('.reveal-item', { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.45, ease: 'power3.out' }, 2.12)
        .call(startTyping, null, 2.15)
        // 5. small hold before unpinning
        .to({}, { duration: 0.35 })

      // Between the mouth filling the screen (~1.8s on the timeline) and the
      // content fading in (~2.45s) the whole screen is black. If the scroll stops
      // in that stretch, glide on to the content (or back out, when scrolling up),
      // so the page never sits on a plain black screen.
      const total = portal.duration()
      typeStartAt = 2.12 / total
      typeResetAt = 2.05 / total
      const blackFrom = 1.8 / total
      const blackTo = 2.45 / total
      const st = portal.scrollTrigger
      let lastDirection = 1
      lenis.on('scroll', ({ direction }) => {
        if (direction) lastDirection = direction
        clearTimeout(snapTimer)
        snapTimer = setTimeout(() => {
          const p = st.progress
          if (p <= blackFrom || p >= blackTo) return
          const target = lastDirection > 0 ? blackTo + 0.02 : blackFrom - 0.06
          lenis.scrollTo(st.start + target * (st.end - st.start), { duration: 0.6 })
        }, 180)
      })
    }, intro)

    return () => {
      clearTimeout(typingTimer)
      clearTimeout(snapTimer)
      window.removeEventListener('mousemove', onMouseMove)
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis.destroy()
      kicker.textContent = TYPED_TEXT
    }
  }, [])

  return (
    // Extra wrapper div: ScrollTrigger wraps the pinned <section> in a "pin-spacer"
    // div, so React needs a parent it still owns when it removes this page.
    <div>
      <section className="mouth-intro" id="mouthIntro" ref={introRef}>
        <div className="intro-stage" id="introStage">
          <div className="intro-grid"></div>

          {floatTags.map((tag, i) => (
            <div key={tag.badge} className={`float-tag float-tag--${i + 1}`} data-depth={tag.depth}>
              <div className="tag-chip">
                <span className="tag-badge">{tag.badge}</span>
                <span className="tag-text">{tag.text}</span>
              </div>
            </div>
          ))}

          <div className="face-wrap" id="faceWrap">
            <svg viewBox="0 0 400 460" role="img" aria-label="Illustrated avatar of Kahlen Ong">
              {/* hair bun (tied back) */}
              <circle cx="200" cy="84" r="34" fill="#141414" />
              <rect x="176" y="108" width="48" height="9" rx="4.5" fill="#facc15" />
              {/* back hair */}
              <ellipse cx="200" cy="200" rx="116" ry="110" fill="#141414" />
              {/* neck + shirt */}
              <rect x="174" y="320" width="52" height="70" rx="10" fill="#f1bea2" />
              <path d="M30,460 C40,400 110,372 200,372 C290,372 360,400 370,460 Z" fill="#1c1c1c" />
              <path d="M152,377 Q200,422 248,377" fill="none" stroke="#efe6d6" strokeWidth="12" strokeLinecap="round" />
              {/* ears */}
              <circle cx="95" cy="252" r="20" fill="#ffd5bd" />
              <circle cx="305" cy="252" r="20" fill="#ffd5bd" />
              <path d="M98,242 Q88,252 98,262" fill="none" stroke="#eeac8e" strokeWidth="3" strokeLinecap="round" />
              <path d="M302,242 Q312,252 302,262" fill="none" stroke="#eeac8e" strokeWidth="3" strokeLinecap="round" />
              {/* face */}
              <ellipse id="face" cx="200" cy="240" rx="106" ry="118" fill="#ffd5bd" />
              {/* front hair with bangs */}
              <path
                fill="#141414"
                d="M94,238 C86,150 132,98 200,98 C268,98 314,150 306,238 C300,214 294,198 284,190 L274,200 L266,184 L254,200 L244,182 L230,198 L220,180 L206,196 L196,178 L184,196 L172,180 L160,198 L148,184 L136,198 L126,190 C110,198 100,214 94,238 Z"
              />
              <path d="M150,126 Q185,108 228,114" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="5" strokeLinecap="round" />
              {/* loose side strands */}
              <path d="M104,226 Q94,290 110,346" fill="none" stroke="#141414" strokeWidth="4" strokeLinecap="round" />
              <path d="M296,226 Q306,290 290,346" fill="none" stroke="#141414" strokeWidth="4" strokeLinecap="round" />
              {/* eyes (outer group = scroll, inner = mouse look) */}
              <g id="eyesScroll">
                <g id="eyesLook">
                  <g className="eye-g">
                    <ellipse cx="160" cy="242" rx="9" ry="10.5" fill="#141414" />
                    <circle cx="163" cy="238" r="3" fill="#fff" />
                    <path d="M151,236 L144,231" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
                  </g>
                  <g className="eye-g">
                    <ellipse cx="240" cy="242" rx="9" ry="10.5" fill="#141414" />
                    <circle cx="243" cy="238" r="3" fill="#fff" />
                    <path d="M249,236 L256,231" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
                  </g>
                </g>
              </g>
              {/* cheeks */}
              <g id="cheeks" fill="#ff8fa3" opacity="0.45">
                <ellipse cx="140" cy="284" rx="16" ry="9" />
                <ellipse cx="260" cy="284" rx="16" ry="9" />
              </g>
              {/* nose */}
              <path id="nose" d="M195,272 Q200,279 205,272" fill="none" stroke="#e09e80" strokeWidth="3" strokeLinecap="round" />
              {/* mouth: smile, then the portal */}
              <path id="smile" d="M180,302 Q200,318 220,302" fill="none" stroke="#8a3b2e" strokeWidth="4" strokeLinecap="round" />
              <ellipse id="mouth" cx="200" cy="305" rx="0" ry="0" fill="#0a0a0a" />
            </svg>
          </div>

          <div className="intro-corner intro-corner--left">
            <div className="scroll-mouse"></div>
            <span>Scroll to enter</span>
          </div>
          <div className="intro-corner intro-corner--right">Applied AI &amp; Analytics</div>
        </div>

        {/* Black screen that appears from inside the mouth */}
        <div className="reveal-screen" id="revealScreen">
          <div className="reveal-inner">
            <span className="reveal-kicker reveal-item">
              <span ref={kickerRef}>{TYPED_TEXT}</span>
              <span className="cursor"></span>
            </span>
            <h1 className="reveal-title reveal-item">
              HI, I'M
              <br />
              KAHLEN ONG<span>.</span>
            </h1>
            <p className="reveal-desc reveal-item">
              An Applied AI &amp; Analytics student at Nanyang Polytechnic building systems involving{' '}
              <span className="kw-pink">Machine Learning</span>, <span className="kw-blue">Data Analytics</span>,{' '}
              <span className="kw-yellow">Predictive Modelling</span> &amp;{' '}
              <span className="kw-red">Full-Stack Development.</span>
            </p>
            <div className="reveal-actions reveal-item">
              <Link to="/about" className="btn btn-light">
                View My Journey <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </Link>
              <Link to="/projects" className="btn btn-ghost">
                View My Projects <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </div>
          </div>

          <div className="marquee reveal-item" aria-label="Tech stack">
            <div className="marquee-track">
              <MarqueeGroup />
              <MarqueeGroup hidden />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
