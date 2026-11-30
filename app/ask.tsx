"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { makeClient, planSearches, streamAnswer } from "@/lib/answer.ts";
import { buildIndex, lookup, queryTerms, searchRules, type LoadedSport } from "@/lib/search.ts";
import { getSport } from "@/lib/sources.ts";
import type { RuleChunk, Scenario, ScenarioFile, SportIndexFile } from "@/lib/types.ts";

export interface SportOption {
  id: string;
  name: string;
  governingBodies: string;
  loaded: boolean;
  documents: { name: string; kind: string; pages: number; url: string; note: string }[];
  scenarioCount: number;
}

const EXAMPLES: Record<string, string> = {
  "inline-hockey": "high stick, hand pass, 6.4.20",
  "ice-hockey": "icing, goal crease, Rule 69",
  soccer: "offside, handball, Law 12",
  cricket: "wide, LBW, Law 28",
  netball: "footwork, contact, Rule 13",
  basketball: "travelling, goaltending, Art. 25",
  afl: "holding the ball, 50 metre penalty, Law 18",
};

const KEY_STORAGE = "rulesref.anthropicKey";
const DEFAULT_STORAGE = "rulesref.defaultSport";

function store(key: string, value?: string): string {
  try {
    if (value === undefined) return localStorage.getItem(key) ?? "";
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch {
    // Private browsing or storage blocked: settings just won't persist.
  }
  return value ?? "";
}

export default function Ask({ sports, defaultSport, basePath }: { sports: SportOption[]; defaultSport: string; basePath: string }) {
  const firstLoaded = sports.find((s) => s.loaded)?.id ?? sports[0].id;
  const [sport, setSport] = useState(sports.find((s) => s.id === defaultSport && s.loaded) ? defaultSport : firstLoaded);
  const [apiKey, setApiKey] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [query, setQuery] = useState("");
  const [loaded, setLoaded] = useState<LoadedSport | null>(null);
  const [results, setResults] = useState<RuleChunk[]>([]);
  // false while typing (predictive dropdown), true once a suggestion is picked or Search is pressed.
  const [committed, setCommitted] = useState(false);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [answer, setAnswer] = useState("");
  const [consulted, setConsulted] = useState<RuleChunk[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [calls, setCalls] = useState<Scenario[] | null>(null);
  const [showCalls, setShowCalls] = useState(false);
  const [picked, setPicked] = useState<Scenario | null>(null);
  const indexes = useRef(new Map<string, LoadedSport>());
  const input = useRef<HTMLInputElement>(null);
  const current = sports.find((s) => s.id === sport)!;

  // Android's back button (and swipe-back) walks the browser history. Each open layer
  // (a common call, the settings panel, the common calls list, search results) gets a
  // history entry, so back closes it. With nothing open, back is swallowed by a guard
  // entry instead of leaving the app to a blank page.
  const layers = (picked ? 1 : 0) + (showSettings ? 1 : 0) + (showCalls ? 1 : 0) + (committed && query.trim() ? 1 : 0);
  const pushed = useRef(0);
  const ignorePop = useRef(false);
  const closeTop = useRef<() => boolean>(() => false);
  closeTop.current = () => {
    if (picked) setPicked(null);
    else if (showSettings) setShowSettings(false);
    else if (showCalls) setShowCalls(false);
    else if (committed && query.trim()) {
      setCommitted(false);
      setQuery("");
    } else return false;
    return true;
  };
  useEffect(() => {
    history.replaceState({ ...history.state, rulesRef: "base" }, "");
    history.pushState({ ...history.state, rulesRef: "guard" }, "");
    const onPop = () => {
      if (ignorePop.current) {
        ignorePop.current = false;
        return;
      }
      if (pushed.current > 0) pushed.current--;
      if (!closeTop.current()) history.pushState({ ...history.state, rulesRef: "guard" }, "");
    };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    if (layers > pushed.current) {
      for (; pushed.current < layers; pushed.current++) history.pushState({ ...history.state, rulesRef: "layer" }, "");
    } else if (layers < pushed.current) {
      // Closed from inside the app (Done, a tab, clearing the search): drop the extra entries.
      const n = pushed.current - layers;
      pushed.current = layers;
      ignorePop.current = true;
      history.go(-n);
    }
  }, [layers]);

  // Restore this browser's settings.
  useEffect(() => {
    setApiKey(store(KEY_STORAGE));
    const saved = store(DEFAULT_STORAGE);
    if (saved && sports.some((s) => s.id === saved && s.loaded)) setSport(saved);
  }, [sports]);

  function chooseSport(id: string) {
    setSport(id);
    store(DEFAULT_STORAGE, id);
  }

  // Load the rulebook as soon as a sport is picked, so results appear while typing.
  useEffect(() => {
    let cancelled = false;
    setLoaded(null);
    setAnswer("");
    setConsulted([]);
    setCalls(null);
    setShowCalls(false);
    setPicked(null);
    setError("");
    const cached = indexes.current.get(sport);
    if (cached) {
      setLoaded(cached);
      return;
    }
    if (!current.loaded) return;
    fetch(`${basePath}/rules/${sport}.json`)
      .then((res) => {
        if (!res.ok) throw new Error("Couldn't load that rulebook.");
        return res.json() as Promise<SportIndexFile>;
      })
      .then((data) => {
        const idx = buildIndex(data);
        indexes.current.set(sport, idx);
        if (!cancelled) setLoaded(idx);
      })
      .catch((err: Error) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, [sport, basePath, current.loaded]);

  // Search as you type.
  useEffect(() => {
    if (!loaded) return;
    const t = setTimeout(() => setResults(query.trim() ? lookup(loaded, query, 25, true) : []), 100);
    return () => clearTimeout(t);
  }, [query, loaded]);

  async function toggleCalls() {
    setShowSettings(false);
    if (showCalls) return setShowCalls(false);
    setPicked(null);
    setShowCalls(true);
    if (calls) return;
    try {
      const res = await fetch(`${basePath}/scenarios/${sport}.json`);
      setCalls(res.ok ? ((await res.json()) as ScenarioFile).scenarios : []);
    } catch {
      setCalls([]);
    }
  }

  function commit(c?: RuleChunk) {
    setCommitted(true);
    setOpen(new Set(c ? [c.id] : []));
    input.current?.blur(); // hide the keyboard so the results can be read
    if (c) setTimeout(() => document.getElementById(`r-${c.id}`)?.scrollIntoView({ block: "start", behavior: "smooth" }), 50);
  }

  // Optional, needs a paid API key: a written answer built from the matching rules.
  async function askAi() {
    const q = query.trim();
    const info = getSport(sport);
    if (!q || busy || !info || !loaded || !apiKey) return;
    setBusy(true);
    setAnswer("");
    setConsulted([]);
    setError("");
    try {
      const client = makeClient(apiKey);
      const searches = await planSearches(client, info, q);
      const chunks = searchRules(loaded, searches, 12);
      setConsulted(chunks);
      let text = "";
      for await (const part of streamAnswer(client, info, q, chunks)) {
        text += part;
        setAnswer(text);
      }
    } catch (err) {
      const status = (err as { status?: number }).status;
      setError(
        status === 401
          ? "That API key wasn't accepted. Check it in Settings."
          : status === 429
            ? "Too many questions right now. Try again in a minute."
            : (err as Error).message || "Something went wrong.",
      );
    } finally {
      setBusy(false);
    }
  }

  const pdfUrl = (c: RuleChunk) => {
    const doc = loaded?.file.documents.find((d) => d.source === c.source);
    return doc ? `${doc.url}#page=${c.page}` : undefined;
  };
  const terms = useMemo(() => queryTerms(query), [query]);
  const primarySource = loaded?.file.documents[0]?.source;
  const heading = (c: RuleChunk) => (c.section && c.section !== c.title ? c.section : c.title) + (/~\d+$/.test(c.id) ? " (cont.)" : "");
  const shownCalls = useMemo(() => {
    if (!calls) return [];
    if (!terms.length) return calls;
    return calls.filter((s) => {
      const hay = [s.title, s.situation, s.call ?? "", ...(s.spot ?? []), ...s.tags].join(" ").toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [calls, terms]);
  const suggesting = !committed && !showCalls && !!query.trim() && !!loaded;

  return (
    <>
      <div className="topbar">
        <p className="brand">Rules Ref</p>
        <form
          className="searchrow"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (!showCalls) commit();
            else input.current?.blur();
          }}
        >
          <input
            ref={input}
            id="q"
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-label={showCalls ? "Filter common calls" : `Search the ${current.name} rules`}
            value={query}
            placeholder={showCalls ? "Filter common calls" : `Search ${current.name} rules`}
            onChange={(e) => {
              setQuery(e.target.value);
              setCommitted(false);
            }}
            onFocus={() => setShowSettings(false)}
          />
          <button
            type="button"
            className="iconbtn"
            aria-label="Settings"
            aria-expanded={showSettings}
            onClick={() => setShowSettings((v) => !v)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path
                fill="currentColor"
                d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.4 7.4 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.4 7.4 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"
                transform="translate(-1 0)"
              />
            </svg>
          </button>
        </form>

        {suggesting && (
          <ul className="suggest" role="listbox" aria-label="Suggestions">
            {results.length === 0 ? (
              <li className="muted suggest-empty">No rules match. Try another word or a rule number.</li>
            ) : (
              results.slice(0, 8).map((c) => (
                <li key={c.id} role="option" aria-selected={false}>
                  <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => commit(c)}>
                    <span className="hit-ref">{c.ref || "Section"}</span>
                    <span className="suggest-title">
                      <Highlight text={heading(c)} terms={terms} />
                    </span>
                  </button>
                </li>
              ))
            )}
            {results.length > 8 && (
              <li>
                <button type="button" className="suggest-all" onMouseDown={(e) => e.preventDefault()} onClick={() => commit()}>
                  See all {results.length} results
                </button>
              </li>
            )}
          </ul>
        )}

        <div className="subrow">
          <button type="button" className="chip" onClick={() => setShowSettings((v) => !v)}>
            {current.name}
          </button>
          {current.scenarioCount > 0 && (
            <button type="button" className={`chip${showCalls ? " on" : ""}`} aria-pressed={showCalls} onClick={toggleCalls}>
              Common calls ({current.scenarioCount})
            </button>
          )}
        </div>
      </div>

      {showSettings && (
        <section className="card settings">
          <label htmlFor="sport">Sport</label>
          <select id="sport" value={sport} onChange={(e) => chooseSport(e.target.value)}>
            {sports.map((s) => (
              <option key={s.id} value={s.id} disabled={!s.loaded}>
                {s.name}
                {s.loaded ? "" : " (coming soon)"}
              </option>
            ))}
          </select>
          <p className="muted">The app remembers your choice on this device.</p>

          <h3 className="set-h">Rulebooks used</h3>
          <ul className="books">
            {current.documents.map((d) => (
              <li key={d.name}>
                <a href={d.url} target="_blank" rel="noreferrer">
                  {d.name}
                </a>
                <span className="muted"> · {d.pages} pages</span>
                {d.note && <p className="muted">{d.note}</p>}
              </li>
            ))}
          </ul>
          <h3 className="set-h">How the app uses them</h3>
          <p className="muted">
            The rule text is copied word for word from each official PDF. Nothing is reworded or summarised. The app splits it
            into numbered rules so you can search it, and removes page headers, footers and the contents pages. Each result links
            to its page in the official PDF.
          </p>
          <p className="muted">
            The common calls are written for this app in plain language and cite these rules. Your competition&apos;s by-laws can
            change the rules, and they take precedence.
          </p>
          <button type="button" onClick={() => setShowSettings(false)}>
            Done
          </button>
        </section>
      )}

      {error && <p className="error">{error}</p>}

      {showCalls && !picked && (
        <section>
          <p className="muted intro">
            Situations that often cause arguments in {current.name}, with what to look for and the best call.
          </p>
          {calls === null ? (
            <p className="muted">Loading…</p>
          ) : shownCalls.length === 0 ? (
            <p className="muted">No common calls match that.</p>
          ) : (
            <ul className="calls">
              {shownCalls.map((s) => (
                <li key={s.id}>
                  <button type="button" className="card call" onClick={() => setPicked(s)}>
                    <span className="call-title">{s.title}</span>
                    <span className="call-spot">{s.situation}</span>
                    {s.call && <span className="call-line">{s.call}</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
      {showCalls && picked && (
        <>
          <button type="button" className="link back" onClick={() => setPicked(null)}>
            ← All common calls
          </button>
          <ScenarioCard s={picked} />
        </>
      )}

      {!showCalls && (answer || busy) && (
        <article className="card answer">
          <ReactMarkdown>{answer || "_Thinking…_"}</ReactMarkdown>
          {consulted.length > 0 && <p className="muted">Based on {consulted.map((c) => c.ref).filter(Boolean).join(", ")}.</p>}
        </article>
      )}

      {!showCalls && committed && query.trim() && loaded && (
        <section className="results">
          {apiKey && (
            <button type="button" disabled={busy} onClick={askAi}>
              {busy ? "Checking the rulebook…" : "Ask AI about this situation"}
            </button>
          )}
          {results.length === 0 ? (
            <p className="muted">No rules match. Try a different word, or the rule number.</p>
          ) : (
            <ol className="hits">
              {results.map((c) => {
                const isOpen = open.has(c.id);
                return (
                  <li key={c.id} id={`r-${c.id}`} className="card hit">
                    <button
                      type="button"
                      className="hit-head"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpen((prev) => {
                          const next = new Set(prev);
                          if (isOpen) next.delete(c.id);
                          else next.add(c.id);
                          return next;
                        })
                      }
                    >
                      <span className="hit-ref">{c.ref || "Section"}</span>
                      <span className="hit-title">
                        <Highlight text={heading(c)} terms={terms} />
                        {c.section && c.section !== c.title && <span className="muted"> · {c.title}</span>}
                      </span>
                    </button>
                    {isOpen ? (
                      <div className="hit-text full">
                        {c.text.split("\n").map((line, i) => (
                          <p key={i} className={/^(?:\(?[a-zA-Z0-9]{1,4}[.)]|[•●▪◦■□➢►▬–-])\s/.test(line) ? "li" : undefined}>
                            <Highlight text={line} terms={terms} />
                          </p>
                        ))}
                      </div>
                    ) : (
                      <p className="hit-text">
                        <Highlight text={snippet(c.text, terms)} terms={terms} />
                      </p>
                    )}
                    <div className="muted hit-meta">
                      {c.kind === "casebook" && <span className="tag">official ruling</span>}
                      {c.source !== primarySource && <span>{c.source} · </span>}
                      page {c.page}
                      {pdfUrl(c) && (
                        <>
                          {" · "}
                          <a href={pdfUrl(c)} target="_blank" rel="noreferrer">
                            open PDF
                          </a>
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      )}

      {!showCalls && !query.trim() && !showSettings && (
        <p className="muted intro">
          Type a word or a rule number, e.g. {EXAMPLES[sport] ?? "a rule name or number"}. Exact phrases come first.
        </p>
      )}
    </>
  );
}

/** About 220 characters of rule text around the first search word. */
function snippet(text: string, terms: string[]): string {
  const lower = text.toLowerCase();
  const at = terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? 0;
  const start = Math.max(0, lower.lastIndexOf(" ", Math.max(0, at - 60)));
  const end = Math.min(text.length, start + 220);
  return `${start > 0 ? "…" : ""}${text.slice(start, end).replace(/\s+/g, " ").trim()}${end < text.length ? "…" : ""}`;
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length || !text) return <>{text}</>;
  const rx = new RegExp(`\\b(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return (
    <>
      {text.split(rx).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

function ScenarioCard({ s }: { s: Scenario }) {
  return (
    <article className="card scenario">
      <p className="eyebrow">Common call</p>
      <h2>{s.title}</h2>
      <p>{s.situation}</p>
      {s.spot && s.spot.length > 0 && (
        <>
          <h3>How to spot it</h3>
          <ul>
            {s.spot.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </>
      )}
      {s.call && (
        <p className="call-box">
          <span className="eyebrow">The call</span>
          {s.call}
        </p>
      )}
      <h3>What the rules say</h3>
      <ul>
        {s.rules.map((r) => (
          <li key={r.ref}>
            <strong>{r.ref}</strong> {r.says}
          </li>
        ))}
      </ul>
      {s.precedent.length > 0 && (
        <>
          <h3>Precedent</h3>
          <ul>
            {s.precedent.map((p) => (
              <li key={p.source}>
                <strong>{p.source}:</strong> {p.says}
              </li>
            ))}
          </ul>
        </>
      )}
      {s.readings.length > 0 && (
        <>
          <h3>Both sides</h3>
          <ul>
            {s.readings.map((r) => (
              <li key={r.label}>
                <strong>{r.label}:</strong> {r.argument}
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="best-call">
        <h3>
          Best call <span className={`tag confidence-${s.confidence.toLowerCase()}`}>{s.confidence} confidence</span>
        </h3>
        <p>{s.best_call}</p>
      </div>
    </article>
  );
}
