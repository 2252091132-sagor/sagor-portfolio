"use client";
import { useState } from "react";
import { db } from "@/lib/db";

export function Theme() {
  return <button onClick={() => { const d = document.documentElement.dataset; d.theme = d.theme === "dark" ? "light" : "dark"; localStorage.theme = d.theme; }}>Toggle theme</button>;
}

export function Projects({ items }: { items: any[] }) {
  const [q, setQ] = useState(""); const [on, setOn] = useState<string[]>([]);
  const tagsOf = (p: any): string[] => (p.tags || "").split(",").map((t: string) => t.trim()).filter(Boolean);
  const shown = items.filter(p => p.title.toLowerCase().includes(q.toLowerCase()) && on.every(t => tagsOf(p).includes(t)));
  return <>
    <input aria-label="Search projects" placeholder="Search projects" value={q} onChange={e => setQ(e.target.value)} />
    <p>{[...new Set(items.flatMap(tagsOf))].map(t => <button key={t} aria-pressed={on.includes(t)} onClick={() => setOn(on.includes(t) ? on.filter(x => x !== t) : [...on, t])}>{t}</button>)}</p>
    <div className="grid">{shown.map(p => <article className="card" key={p.id}>
      {p.image_url && <img src={p.image_url} alt="" />}<h3>{p.title}</h3><p>{p.overview}</p><small>{p.tags}</small>
      {p.details && <p className="pre">{p.details}</p>}
      <p>{p.github_url && <a href={p.github_url}>GitHub </a>}{p.live_url && <a href={p.live_url}>Live demo</a>}</p>
    </article>)}</div>
    {!shown.length && <p>No projects match. Clear the search or a tag.</p>}
  </>;
}

export function Contact() {
  const [status, setStatus] = useState("");
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; setStatus("Sending…");
    const { error } = await db.from("messages").insert(Object.fromEntries(new FormData(form)));
    if (error) return setStatus("Message not sent. Check the fields or email me directly.");
    form.reset(); setStatus("Message sent.");
  }
  return <form onSubmit={send}>
    <input name="name" aria-label="Full name" placeholder="Full name" required minLength={2} maxLength={100} />
    <input name="email" type="email" aria-label="Email" placeholder="Email" required />
    <input name="subject" aria-label="Subject" placeholder="Subject" required minLength={2} maxLength={150} />
    <textarea name="body" aria-label="Message" placeholder="Message" rows={5} required minLength={10} maxLength={3000} />
    <button className="btn">Send message</button><p role="status">{status}</p>
  </form>;
}
