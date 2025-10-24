import React from 'react';
import './App.css';

const highlights = [
  {
    title: 'Experience Architect',
    description:
      'Shiraz blends human-centered design with technical fluency to craft immersive digital journeys.',
    icon: '🎨',
  },
  {
    title: 'Community Catalyst',
    description:
      'From mentorship circles to grassroots initiatives, Shiraz builds spaces where people feel seen and empowered.',
    icon: '🤝',
  },
  {
    title: 'Story Collector',
    description:
      'Every collaboration begins with a conversation—transforming lived experiences into purposeful narratives.',
    icon: '📚',
  },
];

const projects = [
  {
    title: 'The Resonance Atlas',
    description:
      'An interactive map that visualizes personal impact stories from global changemakers, surfacing shared aspirations.',
    tags: ['Data Viz', 'Storytelling', 'WebGL'],
  },
  {
    title: 'Gather & Grow Salon',
    description:
      'A quarterly salon series that weaves together artists, founders, and dreamers around prompts for collective futures.',
    tags: ['Community', 'Experiential', 'Facilitation'],
  },
  {
    title: 'Pulse of Possibility',
    description:
      'A sonic installation that captures biometric rhythms and transforms them into evolving ambient soundscapes.',
    tags: ['Sound Design', 'Immersive', 'Wellness'],
  },
];

const timeline = [
  {
    year: '2024',
    title: 'Designing soulful product ecosystems',
    detail:
      'Leading multidisciplinary teams to shape platforms that feel personal, caring, and alive.',
  },
  {
    year: '2022',
    title: 'Launching the Shiraz Studio',
    detail:
      'Opened a boutique practice focused on narrative strategy, inclusive facilitation, and luminous aesthetics.',
  },
  {
    year: '2019',
    title: 'Co-creating with social innovators',
    detail:
      'Partnered with nonprofits and civic labs to prototype equitable services across cities worldwide.',
  },
];

const values = [
  {
    title: 'Radical Warmth',
    copy: 'Design that feels like a heartfelt welcome, wherever you are in your journey.',
  },
  {
    title: 'Courageous Curiosity',
    copy: 'A commitment to listen deeply, question boldly, and honor every story we meet.',
  },
  {
    title: 'Delight in Detail',
    copy: 'Every pixel, prompt, and playlist is tuned to spark resonance.',
  },
];

function App() {
  return (
    <div className="App">
      <div className="background">
        <span className="orb orb-one" aria-hidden="true" />
        <span className="orb orb-two" aria-hidden="true" />
        <span className="orb orb-three" aria-hidden="true" />
      </div>

      <nav className="nav">
        <div className="logo">Shiraz</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#timeline">Journey</a>
          <a href="#connect">Connect</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-content">
          <span className="eyebrow">Experience Artist &amp; Futurist</span>
          <h1>
            Crafting luminous worlds where people, stories, and technology bloom in harmony.
          </h1>
          <p>
            Shiraz designs rituals, products, and spaces that turn possibility into something you can feel.
            With a background that bridges strategy, sound, and speculative futures, every engagement is an
            invitation to co-create what comes next.
          </p>
          <div className="hero-actions">
            <a className="primary" href="#projects">
              Explore the work
            </a>
            <a className="secondary" href="#connect">
              Start a conversation
            </a>
          </div>
        </div>
        <div className="hero-card" role="presentation">
          <div className="hero-card__inner">
            <p>Currently weaving</p>
            <h2>Radiant Collective Spaces</h2>
            <span className="hero-card__note">Live soundscapes · Ritual design · Narrative prototyping</span>
          </div>
        </div>
      </header>

      <main>
        <section className="section highlights" id="about">
          <div className="section-heading">
            <span>Essence</span>
            <h2>What guides Shiraz</h2>
            <p>
              A tapestry of disciplines—strategy, sonic storytelling, and community design—braided together to
              kindle collective imagination.
            </p>
          </div>
          <div className="grid three">
            {highlights.map((item) => (
              <article className="card" key={item.title}>
                <div className="card-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-heading">
            <span>Selected Works</span>
            <h2>Portals into possibility</h2>
            <p>
              Immersive experiences and narrative systems designed to help communities imagine brighter futures.
            </p>
          </div>
          <div className="grid three">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section values">
          <div className="section-heading">
            <span>Values</span>
            <h2>The rhythm behind the work</h2>
          </div>
          <div className="grid three">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section timeline" id="timeline">
          <div className="section-heading">
            <span>Journey</span>
            <h2>Moments that shaped the craft</h2>
          </div>
          <div className="timeline-list">
            {timeline.map((item) => (
              <article className="timeline-item" key={item.year}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section connect" id="connect">
          <div className="connect-card">
            <h2>Let&apos;s build a radiant future together</h2>
            <p>
              Whether you&apos;re envisioning a soulful product, a transformative gathering, or a sensory adventure,
              Shiraz brings warmth, strategy, and artistry to every collaboration.
            </p>
            <div className="connect-actions">
              <a href="mailto:hello@shiraz.studio" className="primary">
                hello@shiraz.studio
              </a>
              <div className="links">
                <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
                  Instagram
                </a>
                <a href="https://www.behance.net" target="_blank" rel="noreferrer">
                  Behance
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Shiraz Studio. Crafted with curiosity and care.</p>
      </footer>
    </div>
  );
}

export default App;
