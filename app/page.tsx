import Background from "../components/Background";
import ThemeToggle from "../components/ThemeToggle";
import Typing from "../components/Typing";
import ScrollEffects from "../components/ScrollEffects";
import { profile, roles, skills, experience, project, education, learning } from "./data";

export default function Home() {
  return (
    <>
      <Background />
      <ScrollEffects />
      <nav>
        <a href="#top">KL</a>
        <div>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#project">Project</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </div>
      </nav>

      <main id="top">
        <section className="hero">
          <p className="eyebrow reveal"><Typing words={roles} /></p>
          <h1 className="reveal">{profile.name}</h1>
          <p className="lead reveal">{profile.summary}</p>
          <a className="button reveal" href="#contact">Get in touch</a>
        </section>

        <section id="skills">
          <h2 className="reveal">Skills</h2>
          <div className="grid">
            {skills.map((s, i) => (
              <article key={s.group} className="card reveal" style={{ transitionDelay: `${(i % 3) * 100}ms` }}>
                <h3>{s.group}</h3>
                <ul className="chips">{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experience">
          <h2 className="reveal">Experience</h2>
          <h3 className="reveal">{experience.title}</h3>
          <p className="muted reveal">{experience.dates}</p>
          <ol className="timeline">
            {experience.points.map((p) => <li key={p} className="reveal">{p}</li>)}
          </ol>
        </section>

        <section id="project">
          <h2 className="reveal">Project</h2>
          <article className="card reveal">
            <h3>
              <a className="project-link" href={project.links[0].url} target="_blank" rel="noreferrer">{project.name} ↗</a>
            </h3>
            <p className="muted">{project.tag}</p>
            <ul>{project.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="links">
              {project.links.map((l) => <a key={l.url} className="button" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}
            </div>
          </article>
        </section>

        <section id="education">
          {[{ heading: "Education", list: education }, { heading: "Currently learning", list: learning }].map((b) => (
            <div key={b.heading}>
              <h2 className="reveal">{b.heading}</h2>
              <div className="grid">
                {b.list.map((e) => (
                  <article key={e.title} className="card reveal">
                    <h3>{e.title}</h3>
                    <p>{e.place}</p>
                    <p className="muted">{e.dates}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section id="contact" className="contact">
          <h2 className="reveal">Let’s talk</h2>
          <a className="button reveal" href={`mailto:${profile.email}`}>{profile.email}</a>
        </section>
      </main>
    </>
  );
}
