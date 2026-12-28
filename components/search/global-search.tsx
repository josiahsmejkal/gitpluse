"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";

type User = { login: string; avatar_url: string };
const storageKey = "gitpulse-recent-searches";
function readRecent(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string").slice(0, 5) : [];
  } catch { return []; }
}

export function GlobalSearch({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const id = useId();
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const q = query.trim().replace(/^@/, "");
    if (!open || !/^[a-zA-Z0-9-]{2,39}$/.test(q)) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        const data = await response.json() as { users: User[]; error?: string };
        if (!controller.signal.aborted) {
          setUsers(data.users ?? []);
          setMessage(data.error ?? (data.users?.length ? "" : "No matching users."));
        }
      } catch {
        if (!controller.signal.aborted) setMessage("Search is temporarily unavailable.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 350);
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [query, open]);

  function visit(login: string) {
    const name = login.trim().replace(/^@/, "");
    if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(name)) {
      setMessage("Enter a valid GitHub username."); return;
    }
    try { localStorage.setItem(storageKey, JSON.stringify([name, ...readRecent().filter(item => item.toLowerCase() !== name.toLowerCase())].slice(0, 5))); } catch { /* Storage may be unavailable. */ }
    setOpen(false); setQuery(""); setActive(-1); setLoading(false);
    router.push("/u/" + encodeURIComponent(name));
  }
  const q = query.trim().replace(/^@/, "");
  const options = q ? users.map(user => user.login) : recent;
  return <div className={`global-search${compact ? " compact" : ""}`}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <form className="search" onSubmit={event => { event.preventDefault(); if (active >= 0 && options[active]) visit(options[active]); else if (q) visit(q); }}>
      <input aria-label="Search GitHub users" role="combobox" aria-autocomplete="list" aria-expanded={open}
        aria-controls={open ? id : undefined} aria-activedescendant={open && active >= 0 ? `${id}-${active}` : undefined}
        placeholder="Search GitHub users" value={query}
        onFocus={() => { setRecent(readRecent()); setOpen(true); }}
        onChange={event => {
          const value = event.target.value;
          setQuery(value); setUsers([]); setActive(-1); setMessage(""); setOpen(true);
          setLoading(/^[a-zA-Z0-9-]{2,39}$/.test(value.trim().replace(/^@/, "")));
        }}
        onKeyDown={event => {
          if (event.key === "Escape") { setOpen(false); setActive(-1); }
          if (event.key === "ArrowDown" && options.length) { event.preventDefault(); setOpen(true); setActive(index => (index + 1) % options.length); }
          if (event.key === "ArrowUp" && options.length) { event.preventDefault(); setOpen(true); setActive(index => index < 0 ? options.length - 1 : (index - 1 + options.length) % options.length); }
        }}/>
      <button className="primary" type="submit">Search</button>
    </form>
    {open && <div className="search-popover">
      {!q && recent.length > 0 && <p>Recent searches</p>}
      {loading && q ? <p role="status">Searching…</p> : message && q ? <p role="status">{message}</p> : null}
      <div id={id} role="listbox" aria-label={q ? "GitHub users" : "Recent searches"}>
        {options.map((name, index) => <button type="button" role="option" tabIndex={-1} aria-selected={active === index}
          id={`${id}-${index}`} key={name} onMouseDown={event => event.preventDefault()} onClick={() => visit(name)}>
          {q && users[index]?.avatar_url && <Image src={users[index].avatar_url} alt="" width={25} height={25}/>}
          <span>@{name}</span>
        </button>)}
      </div>
    </div>}
  </div>;
}
