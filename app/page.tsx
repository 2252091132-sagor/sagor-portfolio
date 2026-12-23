import Markdown from "react-markdown";
import { db } from "@/lib/db";
import { Theme, Projects, Contact } from "./parts";
export const dynamic = "force-dynamic";

export default async function Home() {
  const get = async (t: string) => (await db.from(t).select("*").eq("published", true).order(t === "entries" ? "sort" : "id")).data ?? [];
  const [entries, projects, skills, posts] = await Promise.all(["entries", "projects", "skills", "posts"].map(get));
  const of = (k: string) => entries.filter(e => e.kind === k);
  const cards = (k: string) => <div className="grid">{of(k).map(e => <article className={`card ${k === "achievement" ? "award" : ""}`} key={e.id}><h3>{e.title}</h3><p>{e.subtitle}<br />{e.period}</p><p>{e.body}</p></article>)}</div>;
  return <>
    <nav>{["About", "Experience", "Skills", "Projects", "Blog", "Contact"].map(s => <a key={s} href={"#" + s.toLowerCase()}>{s}</a>)}<Theme /></nav>
    <header>
      <img className="photo" src="/photo.jpg" alt="Sagor Chandra Roy" />
      <h1>Sagor Chandra Roy</h1>
      <p>IT Support Engineer and IT Infrastructure &amp; Systems Support Specialist</p>
      <p>Dedicated IT Support Professional with 5.4+ years of hands-on experience in enterprise IT operations, workstation management, system deployment, networking, and technical troubleshooting.</p>
      <a className="btn" href="/cv.pdf" download>Download CV</a> <a className="btn" href="#contact">Contact me</a>
    </header>
    <main>
      <section id="about"><h2>About me</h2><p>I work as an IT Assistant at Singer Bangladesh Limited, supporting IT operations across 58 retail shops in the Central-A region. My work covers Windows Autopilot, SCCM, Active Directory, networking and hardware troubleshooting. I enjoy optimizing systems and solving complex IT problems.</p></section>
      <section id="experience"><h2>Experience</h2><div className="timeline">{of("experience").map((e, i) => <details key={e.id} open={!i}><summary><b>{e.title}</b>, {e.subtitle} ({e.period})</summary><p className="pre">{e.body}</p></details>)}</div></section>
      <section><h2>Featured achievement</h2>{cards("achievement")}</section>
      <section id="skills"><h2>Skills</h2><div className="grid">{[...new Set(skills.map(s => s.category))].map(c => <div className="card" key={c}><h3>{c}</h3>{skills.filter(s => s.category === c).map(s => <p key={s.id}>{s.name}{s.level != null && <progress value={s.level} max={100} aria-label={s.name} />}</p>)}</div>)}</div></section>
      <section id="projects"><h2>Experience-based projects</h2><Projects items={projects} /></section>
      <section id="blog"><h2>Blog</h2>{posts.length ? posts.map(p => <details key={p.id}><summary>{p.title} ({p.category}, {Math.max(1, Math.ceil((p.body || "").split(/\s+/).length / 200))} min read)</summary><Markdown>{p.body}</Markdown></details>) : <p>No articles published yet.</p>}</section>
      <section><h2>Education</h2>{cards("education")}<h2>Training</h2>{cards("training")}</section>
      <section id="contact"><h2>Contact</h2><p><a href="mailto:sagorroy3188@gmail.com">sagorroy3188@gmail.com</a><br /><a href="tel:+8801774258176">+8801774258176</a><br />Gulshan-2, Dhaka</p><Contact /></section>
    </main>
    <footer>© {new Date().getFullYear()} Sagor Chandra Roy, IT Support Professional. <a href="#">Back to top</a></footer>
  </>;
}
