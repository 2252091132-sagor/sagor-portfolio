"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/db";
const fields: Record<string, string[]> = {
  projects: ["title", "overview", "tags", "details", "image_url", "github_url", "live_url", "published"],
  posts: ["title", "category", "body", "published"],
  skills: ["category", "name", "level", "published"],
  entries: ["kind", "title", "subtitle", "period", "body", "sort", "published"],
  messages: ["name", "email", "subject", "body", "read"],
};
export default function Admin() {
  const [user, setUser] = useState(false), [table, setTable] = useState("projects"), [rows, setRows] = useState<any[]>([]), [row, setRow] = useState<any>(null), [note, setNote] = useState("");
  const load = async () => setRows((await db.from(table).select("*").order("id")).data ?? []);
  useEffect(() => { const { data } = db.auth.onAuthStateChange((_, s) => setUser(!!s)); return () => data.subscription.unsubscribe(); }, []);
  useEffect(() => { setRow(null); setRows([]); if (user) load(); }, [user, table]);
  async function done(p: PromiseLike<{ error: any }>) { const { error } = await p; setNote(error ? error.message : "Saved."); if (!error) { setRow(null); load(); } }
  async function upload(f?: File) {
    if (!f) return; const path = `${Date.now()}-${f.name.replace(/[^\w.]/g, "_")}`;
    const { error } = await db.storage.from("images").upload(path, f);
    if (error) return setNote(error.message);
    setRow((r: any) => ({ ...r, image_url: db.storage.from("images").getPublicUrl(path).data.publicUrl }));
  }
  if (!user) return <main><h1>Admin sign in</h1><form onSubmit={async e => { e.preventDefault(); const f = new FormData(e.currentTarget); const { error } = await db.auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) }); setNote(error?.message ?? ""); }}>
    <input name="email" type="email" placeholder="Email" required /><input name="password" type="password" placeholder="Password" required /><button className="btn">Sign in</button><p role="alert">{note}</p></form></main>;
  return <main><h1>Dashboard</h1>
    <p>{Object.keys(fields).map(t => <button key={t} aria-pressed={t === table} onClick={() => setTable(t)}>{t}</button>)} <button onClick={() => db.auth.signOut()}>Sign out</button></p>
    <p>{rows.length} {table}{table === "messages" && `, ${rows.filter(r => !r.read).length} unread`}. <span role="status">{note}</span></p>
    {table !== "messages" && <button className="btn" onClick={() => setRow({})}>Add new</button>}
    {row && <form onSubmit={e => { e.preventDefault(); const { id, created_at, ...v } = row; done(id ? db.from(table).update(v).eq("id", id) : db.from(table).insert(v)); }}>
      {fields[table].map(k => <label key={k}>{k}<br />{k === "published" || k === "read"
        ? <input type="checkbox" checked={!!row[k]} onChange={e => setRow({ ...row, [k]: e.target.checked })} />
        : <textarea style={{ width: "100%" }} rows={k === "body" || k === "details" ? 8 : 1} readOnly={table === "messages"} value={row[k] ?? ""} onChange={e => setRow({ ...row, [k]: e.target.value || null })} />}</label>)}
      {table === "projects" && <input type="file" accept="image/*" onChange={e => upload(e.target.files?.[0])} />}
      <button className="btn">Save</button><button type="button" onClick={() => setRow(null)}>Cancel</button></form>}
    {rows.map(r => <p className="card" key={r.id}>{r.title || r.name} {r.subject} <button onClick={() => setRow(r)}>Open</button> <button onClick={() => confirm("Delete this item?") && done(db.from(table).delete().eq("id", r.id))}>Delete</button></p>)}
  </main>;
}
