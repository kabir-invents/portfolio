import DataPixelArc from './components/originkit/ui/data-pixel-arc'

const HERO_LINES = ['I build KabirUI,', 'a launcher for', 'your home screen']

function ArrowIcon() {
  return (
    <svg
      className="link-icon"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}

function DownIcon() {
  return (
    <svg
      className="link-icon"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14m-6-6 6 6 6-6" />
    </svg>
  )
}

/* Per-letter hero headline, exactly like the original: each letter rises with
   fade and blur-to-sharp over 3s, staggered 0.12s per letter. */
function HeroTitle() {
  let letterIndex = 0
  return (
    <h1 id="hero-title" aria-label="I build KabirUI, a launcher for your home screen">
      {HERO_LINES.map((line, lineIndex) => (
        <span key={line}>
          {lineIndex > 0 && <br />}
          <span className="hero-line">
            {line.split('').map((char, charIndex) => {
              if (char === ' ') {
                return ' '
              }
              const delay = (letterIndex++ * 0.08).toFixed(2)
              return (
                <span
                  key={`${lineIndex}-${charIndex}`}
                  className="letter"
                  aria-hidden="true"
                  style={{ animationDelay: `${delay}s` }}
                >
                  {char}
                </span>
              )
            })}
          </span>
        </span>
      ))}
    </h1>
  )
}

export default function App() {
  const year = new Date().getFullYear()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="kofi-banner">
        Support me on these projects via{' '}
        <a href="https://ko-fi.com/kabirinvents" target="_blank" rel="noopener noreferrer">
          Ko-fi
        </a>
      </div>
      <main id="main">
        <div className="landing-frame">
          <header className="site-header shell">
            <a className="wordmark" href="#" aria-label="KabirInvents home">
              KabirInvents<span className="wordmark-dot">.</span>
            </a>
            <nav aria-label="Main navigation">
              <a href="#work">Work</a>
              <a href="#about">About</a>
              <a className="nav-support" href="#support">
                Support <ArrowIcon />
              </a>
            </nav>
          </header>
          <section className="hero shell" aria-labelledby="hero-title">
            <DataPixelArc
              background="#000000"
              baseColor="#a1a1aa"
              accentColor="#ffffff"
              highlight="#ffffff"
              style={{ position: 'absolute', inset: 0, minWidth: 0, minHeight: 0 }}
            />
            <div className="hero-content">
              <div className="hero-copy">
                <p className="intro">Kabir Gagneja</p>
                <HeroTitle />
                <div className="hero-actions">
                  <a className="button dark" href="#work">
                    View projects <DownIcon />
                  </a>
                  <a
                    className="text-link"
                    href="https://www.instagram.com/kabir_invents/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Say hello <ArrowIcon />
                  </a>
                </div>
              </div>
              <figure className="hero-portrait">
                <img
                  data-skeleton
                  src="/avatar.jpg"
                  alt="Kabir Gagneja"
                  fetchPriority="high"
                  width={320}
                  height={320}
                />
                <figcaption>The person behind Kabir Invents</figcaption>
              </figure>
            </div>
          </section>
        </div>

        <section id="work" className="work-section shell" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">Projects</h2>
            <p className="section-note">Android apps &amp; systems</p>
          </div>
          <article className="project featured-project kabirui-project">
            <div className="kabirui-art">
              <img
                data-skeleton
                className="project-screen"
                src="/launcher_real_home.png"
                alt="KabirUI home screen with clock and battery widgets"
                loading="lazy"
                width={1080}
                height={2340}
              />
            </div>
            <div className="project-copy">
              <p className="project-meta">Android launcher · Version 6.0.0 · Free</p>
              <h3 className="kabirui-title">
                <img
                  className="kabirui-lockup"
                  src="/primary-lockup.png"
                  alt="KabirUI"
                  width={2400}
                  height={800}
                />
              </h3>
              <p>
                KabirUI is a privacy-first Android launcher. Choose your wallpapers, widgets and
                layout, with 58 clock faces and 58 battery designs. No ads or trackers.
              </p>
              <p>Version 6 improves Quick Search, simplifies setup, and fixes the Weather widget layout.</p>
              <p>KabirUI is an individual project, made by Kabir Gagneja.</p>
              <p>KabirUI is open source.</p>
              <p>
                Search locally on your phone, use web search by default, or choose a contact with
                Android’s contact picker.
              </p>
              <div className="kabirui-links">
                <a
                  className="button dark"
                  href="https://play.google.com/store/apps/details?id=com.kabirinvents.kabirlauncher"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Google Play <ArrowIcon />
                </a>
                <a
                  className="text-link"
                  href="https://kabirui.kabirinvents.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore KabirUI <ArrowIcon />
                </a>
                <a
                  className="text-link"
                  href="https://github.com/kabir-invents/KabirUI"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source on GitHub <ArrowIcon />
                </a>
              </div>
            </div>
          </article>
          <article className="project featured-project kabirdns-project">
            <div className="kabirdns-art">
              <img
                className="kabirdns-logo"
                src="/kabirdns-logo.png"
                alt="KabirDNS logo"
                loading="lazy"
                width={480}
                height={480}
              />
            </div>
            <div className="project-copy">
              <p className="project-meta">Android app · Shut down 10 Sep 2026</p>
              <h3>KabirDNS</h3>
              <p>
                Shut down on 10 Sep 2026; all accounts and user data were permanently deleted. It
                reached 5,735 installs on Google Play with no ads or promotion, with a 4.0 rating
                from 29 users.
              </p>
            </div>
          </article>
        </section>

        <section id="about" className="about-section shell" aria-labelledby="about-title">
          <div className="about-copy">
            <h2 id="about-title">About</h2>
            <p>I’m Kabir Gagneja, a developer. I build Android apps and backend systems.</p>
            <p>This is where I share my projects and what I’m building next.</p>
            <a
              className="text-link"
              href="https://www.instagram.com/kabir_invents/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow along on Instagram <ArrowIcon />
            </a>
          </div>
        </section>

        <section id="support" className="support-section" aria-labelledby="support-title">
          <div className="shell support-grid">
            <div className="support-copy">
              <h2 id="support-title">Support</h2>
              <p>You can support my work on Ko-fi. Thank you.</p>
              <a
                className="button dark"
                href="https://ko-fi.com/kabirinvents"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit my Ko-fi <ArrowIcon />
              </a>
            </div>
            <div className="kofi-card glass">
              <div className="kofi-heading">
                <div>
                  <strong>Support KabirInvents</strong>
                  <span>Powered by Ko-fi</span>
                </div>
              </div>
              <iframe
                id="kofiframe"
                src="https://ko-fi.com/kabirinvents/?hidefeed=true&widget=true&embed=true&preview=true"
                height={712}
                loading="lazy"
                title="Support KabirInvents on Ko-fi"
                style={{ border: 'none', width: '100%', padding: '4px', background: '#000000' }}
              ></iframe>
              <p className="embed-help">
                Widget not loading?{' '}
                <a href="https://ko-fi.com/kabirinvents" target="_blank" rel="noopener noreferrer">
                  Open Ko-fi directly
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="contact-section shell">
          <div>
            <h2>Contact</h2>
            <a
              href="https://www.instagram.com/kabir_invents/"
              target="_blank"
              rel="noopener noreferrer"
            >
              @kabir_invents <ArrowIcon />
            </a>
            <a
              href="https://github.com/kabir-invents"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/kabir-invents <ArrowIcon />
            </a>
            <a href="mailto:kabirinvents@kabirinvents.com">kabirinvents@kabirinvents.com</a>
          </div>
        </section>
      </main>
      <footer className="site-footer shell">
        <a className="wordmark" href="#">
          KabirInvents<span className="wordmark-dot">.</span>
        </a>
        <span>© {year} Kabir Gagneja</span>
      </footer>
    </>
  )
}
