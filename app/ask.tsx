"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { makeClient, planSearches, streamAnswer } from "@/lib/answer.ts";
import { articlesFor } from "@/lib/articles.ts";
import { loadJson } from "@/lib/offline.ts";
import { parseRoute, routeHash } from "@/lib/route.ts";
import { buildIndex, lookup, queryTerms, searchRules, type LoadedSport } from "@/lib/search.ts";
import { getSport } from "@/lib/sources.ts";
import type { RuleChunk, Scenario, ScenarioFile, SportIndexFile } from "@/lib/types.ts";
import { ANIMATED } from "@/lib/anim/ids.ts";
import ScenarioAnimation from "./scenario-animation.tsx";
import { useNav } from "./use-nav.ts";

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
  const indexes = useRef(new Map<string, LoadedSport>());
  const input = useRef<HTMLInputElement>(null);
  const current = sports.find((s) => s.id === sport)!;

  // Screens are hash routes (#/, #/search?q=, #/calls, #/calls/<id>, #/articles/<id>) and the settings panel is a
  // modal; each one is a history entry, so back (Android's button, swipe-back, or the on-screen
  // Back button) steps through them without leaving or reloading the app. See use-nav.ts.
  const nav = useNav();
  const { route } = nav;
  const showSettings = nav.modal === "settings";
  const showCalls = route.screen === "calls" || route.screen === "call";
  const picked = route.screen === "call" ? (calls?.find((s) => s.id === route.id) ?? null) : null;
  const articles = articlesFor(sport);
  const article = route.screen === "article" ? articles.find((a) => a.id === route.id) : undefined;
  const toggleSettings = () => (showSettings ? nav.closeModal() : nav.openModal("settings"));

  // Keep the search box in step with the screen being shown (including after back or a reload).
  const routeKey = routeHash(route);
  const lastScreen = useRef(route.screen);
  useEffect(() => {
    const was = lastScreen.current;
    lastScreen.current = route.screen;
    if (route.screen === "search") {
      setQuery(route.q);
      setCommitted(true);
    } else if (route.screen === "home" || route.screen === "article" || ((route.screen === "calls" || route.screen === "call") && was !== "calls" && was !== "call")) {
      setQuery("");
      setCommitted(false);
    }
    if (route.screen === "call" || route.screen === "article") scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  // Restore this browser's settings.
  useEffect(() => {
    setApiKey(store(KEY_STORAGE));
    const saved = store(DEFAULT_STORAGE);
    if (saved && sports.some((s) => s.id === saved && s.loaded)) setSport(saved);
  }, [sports]);

  function chooseSport(id: string) {
    setSport(id);
    store(DEFAULT_STORAGE, id);
    // A common call or article that the new sport doesn't have can't stay open.
    if (route.screen === "call") nav.back();
    else if (route.screen === "article" && !articlesFor(id).some((a) => a.id === route.id)) nav.home();
  }

  // Load the rulebook as soon as a sport is picked, so results appear while typing.
  useEffect(() => {
    let cancelled = false;
    setLoaded(null);
    setAnswer("");
    setConsulted([]);
    setCalls(null);
    setError("");
    const cached = indexes.current.get(sport);
    if (cached) {
      setLoaded(cached);
      return;
    }
    if (!current.loaded) return;
    // Local first: the network gets 3 seconds, then the copy saved on this device is used.
    loadJson<SportIndexFile>(`${basePath}/rules/${sport}.json`)
      .then((data) => {
        const idx = buildIndex(data);
        indexes.current.set(sport, idx);
        if (!cancelled) setLoaded(idx);
      })
      .catch(() => !cancelled && setError("Couldn't load that rulebook. Connect to the internet once to download it."));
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

  // The common calls load whenever their screen is showing (also after a reload on that screen).
  useEffect(() => {
    if (!showCalls || calls) return;
    let cancelled = false;
    loadJson<ScenarioFile>(`${basePath}/scenarios/${sport}.json`)
      .then((f) => !cancelled && setCalls(f.scenarios))
      .catch(() => !cancelled && setCalls([]));
    return () => {
      cancelled = true;
    };
  }, [showCalls, calls, sport, basePath]);

  function toggleCalls() {
    if (showCalls) nav.home();
    else nav.go({ screen: "calls" });
  }

  function commit(c?: RuleChunk) {
    const q = query.trim();
    if (!q) return;
    // A new search replaces the results screen rather than stacking on it: back goes to where you were.
    nav.go({ screen: "search", q }, { replace: route.screen === "search" });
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
      const hay = [s.name, s.means, s.title, s.situation, s.call ?? "", ...(s.spot ?? []), ...s.tags].join(" ").toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [calls, terms]);
  const suggesting = !committed && !showCalls && !!query.trim() && !!loaded;

  return (
    <>
      <div className="topbar">
        <div className="brandrow">
          {nav.canGoBack && (
            <button type="button" className="backbtn" onClick={nav.back} aria-label="Back">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back
            </button>
          )}
          <h1 className="sport-title">
            <select aria-label="Sport" value={sport} onChange={(e) => chooseSport(e.target.value)}>
              {sports.map((s) => (
                <option key={s.id} value={s.id} disabled={!s.loaded}>
                  {s.name}
                  {s.loaded ? "" : " (coming soon)"}
                </option>
              ))}
            </select>
          </h1>
        </div>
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
              // Clearing the box on the results screen goes back to where the search started.
              if (!e.target.value.trim() && route.screen === "search") nav.back();
            }}
            onFocus={() => nav.closeModal()}
          />
          <button
            type="button"
            className="iconbtn"
            aria-label="Settings"
            aria-expanded={showSettings}
            onClick={toggleSettings}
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

        {current.scenarioCount > 0 && (
          <div className="subrow">
            <button type="button" className={`chip${showCalls ? " on" : ""}`} aria-pressed={showCalls} onClick={toggleCalls}>
              Common calls ({current.scenarioCount})
            </button>
          </div>
        )}
      </div>

      {showSettings && (
        <section className="card settings">
          <h3 className="set-h">{current.name} rulebooks used</h3>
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
          <p className="muted">
            The articles are general advice written for this app. They aren&apos;t from the rulebooks.
          </p>
          <p className="muted">To change sport, tap its name at the top of the screen. The app remembers your choice on this device.</p>
          <button type="button" onClick={nav.closeModal}>
            Done
          </button>
        </section>
      )}

      {error && <p className="error">{error}</p>}

      {showCalls && !picked && (
        <section>
          <p className="muted intro">
            The calls that come up most in {current.name}: what each one means, what to look for and the best call.
          </p>
          {calls === null ? (
            <p className="muted">Loading…</p>
          ) : shownCalls.length === 0 ? (
            <p className="muted">No common calls match that.</p>
          ) : (
            <ul className="calls">
              {shownCalls.map((s) => (
                <li key={s.id}>
                  <button type="button" className="card call" onClick={() => nav.go({ screen: "call", id: s.id })}>
                    <span className="call-title">{s.name}</span>
                    <span className="call-spot">{s.means}</span>
                    {s.call && <span className="call-line">{s.call}</span>}
                    {sport === "inline-hockey" && ANIMATED.has(s.id) && <span className="call-anim">▶ 4 animations</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
      {showCalls && picked && (
        <>
          <button type="button" className="link back" onClick={nav.back}>
            ← All common calls
          </button>
          <ScenarioCard key={picked.id} s={picked} animated={sport === "inline-hockey" && ANIMATED.has(picked.id)} />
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

      {route.screen === "article" && !committed && (
        article ? (
          <article className="card article">
            <h2>{article.title}</h2>
            <ReactMarkdown
              components={{
                // In-app links go through the router so Back returns here.
                a: ({ href = "", children }) => (
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      nav.go(parseRoute(href));
                    }}
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {article.body}
            </ReactMarkdown>
          </article>
        ) : (
          <p className="muted">That article isn&apos;t available for {current.name}.</p>
        )
      )}

      {route.screen === "home" && !query.trim() && !showSettings && (
        <>
          <p className="muted intro">
            Type a word or a rule number, e.g. {EXAMPLES[sport] ?? "a rule name or number"}. Exact phrases come first.
          </p>
          <section>
            <h2 className="list-h">Articles</h2>
            <ul className="calls">
              {articles.map((a) => (
                <li key={a.id}>
                  <button type="button" className="card call" onClick={() => nav.go({ screen: "article", id: a.id })}>
                    <span className="call-title">{a.title}</span>
                    <span className="call-spot">{a.summary}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </>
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

function ScenarioCard({ s, animated }: { s: Scenario; animated: boolean }) {
  return (
    <article className="card scenario">
      <p className="eyebrow">Common call</p>
      <h2>{s.name}</h2>
      <p>{s.means}</p>
      {animated && <ScenarioAnimation id={s.id} />}
      <h3>{s.title}</h3>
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
