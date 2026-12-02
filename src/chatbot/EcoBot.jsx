/**
 * EcoBot.jsx — the floating chat window ("EcoBot, your nature guide").
 * Interface only: answers come from engine.js, which reads knowledge.js (unchanged).
 * The conversation is kept for the current browser tab only (sessionStorage); nothing is sent anywhere.
 *
 * - Floating launcher → panel opens with a soft scale/fade (bottom sheet on phones)
 * - Esc closes and returns focus to the launcher
 * - The panel stays mounted (inert while closed) so it can animate in and out
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { answer } from "./engine";
import { greeting, suggestions } from "./knowledge";
import { whatsappLink } from "@/utils/links";
import { IconSend, IconWhatsApp, IconClose, IconLeaf, IconArrow } from "@/components/Icons";
import { asset } from "@/utils/asset";

const STORE = "ecobot-log-v1";

export default function EcoBot() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState([{ from: "bot", text: greeting }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);

  useEffect(() => {
    try { const saved = JSON.parse(sessionStorage.getItem(STORE) || "null"); if (Array.isArray(saved) && saved.length) setLog(saved); } catch {}
  }, []);
  useEffect(() => { try { sessionStorage.setItem(STORE, JSON.stringify(log.slice(-40))); } catch {} }, [log]);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" }); }, [log, typing, open]);
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 220);
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); launcherRef.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    const phone = window.matchMedia("(max-width: 560px)").matches;
    if (phone) { document.documentElement.classList.add("ecobot-open"); window.__lenis?.stop(); }
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      if (phone) { document.documentElement.classList.remove("ecobot-open"); window.__lenis?.start(); }
    };
  }, [open]);

  const ask = (text) => {
    const q = text.trim();
    if (!q || typing) return;
    setLog((l) => [...l, { from: "user", text: q }]);
    setInput("");
    setTyping(true);
    const reply = answer(q);
    setTimeout(() => { setLog((l) => [...l, { from: "bot", ...reply }]); setTyping(false); }, 450 + Math.min(900, reply.text.length * 2));
  };

  const close = () => { setOpen(false); launcherRef.current?.focus(); };

  return (
    <div className={`ecobot ${open ? "is-open" : ""}`}>
      <button ref={launcherRef} className="ecobot-launcher" onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close EcoBot" : "Open EcoBot, your nature guide"} aria-expanded={open} aria-controls="ecobot-panel">
        <span className="ecobot-launcher__icon ecobot-launcher__icon--open" aria-hidden="true"><IconLeaf width="24" height="24" /></span>
        <span className="ecobot-launcher__icon ecobot-launcher__icon--close" aria-hidden="true"><IconClose width="22" height="22" /></span>
        <span className="ecobot-launcher__label" aria-hidden="true">Ask EcoBot</span>
      </button>

      <div id="ecobot-panel" className="ecobot-panel" role="dialog" aria-modal="false" aria-label="EcoBot, your nature guide" inert={!open} data-lenis-prevent>
        <div className="ecobot-head">
          <span className="ecobot-avatar"><img src={asset("/images/logo/ecotree-logics-mark-light.png")} alt="" width="30" height="23" /></span>
          <div className="ecobot-head__text">
            <strong>EcoBot</strong>
            <small><span className="ecobot-online" aria-hidden="true" />Your nature guide</small>
          </div>
          <button className="ecobot-close" onClick={close} aria-label="Close EcoBot"><IconClose width="20" height="20" /></button>
        </div>

        <div className="ecobot-log" ref={logRef} aria-live="polite">
          {log.map((m, i) => (
            <div key={i} className={`msg msg--${m.from}`}>
              <div className="msg__bubble">{m.text}</div>
              {m.links?.length > 0 && (
                <div className="msg__links">
                  {m.links.map((l) => (
                    <Link key={l.href + l.label} href={l.href} onClick={() => window.innerWidth < 560 && setOpen(false)}>
                      {l.label} <IconArrow width="13" height="13" />
                    </Link>
                  ))}
                  {m.unknown && <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><IconWhatsApp width="13" height="13" /> WhatsApp</a>}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="msg msg--bot" aria-label="EcoBot is typing">
              <div className="msg__bubble"><span className="typing"><i /><i /><i /></span></div>
            </div>
          )}
          {log.length <= 2 && !typing && (
            <div className="ecobot-suggest" aria-label="Suggested questions">
              {suggestions.map((s) => <button key={s} onClick={() => ask(s)}>{s}</button>)}
            </div>
          )}
        </div>

        <form className="ecobot-form" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
          <label htmlFor="ecobot-input" className="sr-only">Ask EcoBot a question</label>
          <input id="ecobot-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about services, projects, products…" maxLength={300} autoComplete="off" enterKeyHint="send" />
          <button type="submit" aria-label="Send question" disabled={!input.trim() || typing}><IconSend width="19" height="19" /></button>
        </form>
        <p className="ecobot-foot">
          EcoBot answers only about EcoTree Logics. For anything else, <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp the team</a>.
        </p>
      </div>
    </div>
  );
}
