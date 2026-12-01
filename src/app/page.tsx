
const works = [
  {
    slug: "the-last-signal",
    number: "01",
    type: "SHORT FILM",
    title: "The Last Signal",
    year: "2026",
    image: "/images/the-last-signal.png",
    className: "work-large",
  },
  {
    slug: "after-the-silence",
    number: "02",
    type: "VISUAL EXPERIMENT",
    title: "After the Silence",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85",
    className: "",
  },
  {
    slug: "nocturne",
    number: "03",
    type: "MUSIC",
    title: "Nocturne",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=85",
    className: "",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="/" className="logo">
          CIXOVEN<span>.</span>
        </a>

        <nav className="main-nav">
          <a href="/works">WORKS</a>
          <a href="/projects">PROJECTS</a>
          <a href="#about">ABOUT</a>
        </nav>

        <a href="mailto:hello@cixoven.com" className="contact-link">
          GET IN TOUCH <span>↗</span>
        </a>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">
            INDEPENDENT CREATIVE ARCHIVE <span>— EST. 2026</span>
          </p>

          <h1>
            A space for
            <br />
            everything I <em>create.</em>
          </h1>

          <div className="hero-bottom">
            <p>
              Stories, images, sounds, and digital things.
              <br />
              A collection of ideas brought into existence.
            </p>

            <a href="#works" className="circle-link">
              <span>EXPLORE</span>
              <strong>↓</strong>
            </a>
          </div>
        </div>

        <div className="hero-index">01 / 04</div>
      </section>

      <section className="intro section-padding">
        <p className="eyebrow">A PERSONAL ARCHIVE</p>

        <div className="intro-content">
          <h2>
            Not limited to one medium.
            <br />
            <span>Driven by curiosity.</span>
          </h2>

          <p>
            CIXOVEN is a space to experiment, create, and collect.
            From moving images to written stories, from sound to
            digital experiences — everything begins with an idea.
          </p>
        </div>
      </section>

      <section className="works-section section-padding" id="works">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED CREATIONS / 2026</p>
            <h2>Selected Works<span>.</span></h2>
          </div>

          <a href="/works" className="text-link">
            VIEW ALL WORKS ↗
          </a>
        </div>

        <div className="works-grid">
          {works.map((work) => (
            <a
              href={`/works/${work.slug}`}
              className={`work-card ${work.className}`}
              key={work.slug}
            >
              <div
                className="work-image"
                style={{
                  backgroundImage: `url("${work.image}")`,
                }}
              >
                <span className="work-number">{work.number}</span>
                <span className="work-arrow">↗</span>
              </div>

              <div className="work-meta">
                <div>
                  <p className="eyebrow">{work.type}</p>
                  <h3>{work.title}</h3>
                </div>

                <span>{work.year}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="project-section section-padding" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CURRENTLY IN THE MAKING</p>
            <h2>Ongoing Projects<span>.</span></h2>
          </div>

          <span className="project-count">01 ACTIVE PROJECT</span>
        </div>

        <a
          href="/projects/the-last-signal"
          className="project-feature"
        >
          <div className="project-visual">
            <div className="project-visual-text">
              <span>PROJECT 001</span>
              <strong>THE LAST<br />SIGNAL</strong>
              <span>AN AI ANIMATED SHORT FILM</span>
            </div>
          </div>

          <div className="project-info">
            <p className="eyebrow">IN PROGRESS · 2026</p>

            <h3>The Last Signal</h3>

            <p>
              A story about the last message sent from a world
              that no longer exists. An experiment in storytelling,
              animation, and sound.
            </p>

            <span className="text-link">EXPLORE PROJECT ↗</span>
          </div>
        </a>
      </section>

      <section className="about-section section-padding" id="about">
        <p className="eyebrow">BEHIND CIXOVEN</p>

        <h2>
          Making things.
          <br />
          <em>Leaving traces.</em>
        </h2>

        <div className="about-bottom">
          <p>
            An independent creator exploring different ways
            to turn ideas into reality. This is an archive
            of that journey.
          </p>

          <a href="mailto:hello@cixoven.com" className="text-link">
            SAY HELLO ↗
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <a href="/" className="logo">
          CIXOVEN<span>.</span>
        </a>

        <p>AN INDEPENDENT CREATIVE ARCHIVE</p>

        <span>© 2026 CIXOVEN</span>
      </footer>
    </main>
  );
}
