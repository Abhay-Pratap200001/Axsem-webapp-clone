import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, MessageSquareHeart, Minus, RotateCcw, Send, X } from "lucide-react";
import { company } from "../../data/site.js";
import "./chat.css";

const LIMIT = 500;
const YEAR = new Date().getFullYear();
const GREETING = "Namaste! I am the official assistant for Axsem Softwares. Ask me about our services, products, packages, or how to reach us.";
const QUESTIONS = [
  "What services does Axsem Softwares offer?",
  "What are your website package prices?",
  "Which software products do you have?",
  "Where is your office located and how can I contact you?",
];

/**
 * The stand-in answer. Replace this with the real assistant: it receives the
 * visitor's message and returns the reply text.
 */
async function getReply() {
  await new Promise((done) => setTimeout(done, 900));
  return `Thanks for your message. The assistant is not connected yet — please call ${company.phone} or email ${company.email}.`;
}

/** The "Ask Us" button and its chat window. */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const log = useRef(null);
  const input = useRef(null);
  const chat = useRef(0); // raised on restart, so a late reply is dropped

  useEffect(() => {
    if (!open) return undefined;
    input.current?.focus({ preventScroll: true });
    const close = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  useEffect(() => {
    if (log.current && messages.length) log.current.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  const send = async (text) => {
    const message = text.trim();
    if (!message || typing) return;
    const id = chat.current;
    setMessages((all) => [...all, { mine: true, text: message }]);
    setDraft("");
    setTyping(true);
    const reply = await getReply(message);
    if (id !== chat.current) return;
    setMessages((all) => [...all, { mine: false, text: reply }]);
    setTyping(false);
  };

  const restart = () => {
    chat.current += 1;
    setMessages([]);
    setDraft("");
    setTyping(false);
  };
  // Closing ends the conversation; minimising keeps it.
  const end = () => {
    restart();
    setOpen(false);
  };

  return (
    <>
      {/* Attached to the body, so the window can sit above the top menu. */}
      {createPortal(<AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-label="Axsem Assistant" className="chat" initial={{ opacity: 0, y: 30, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.9 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}>
            <header className="chat-head">
              <span className="chat-avatar"><MessageSquareHeart className="size-5" aria-hidden /></span>
              <div className="min-w-0 grow">
                <p className="font-display text-base font-extrabold leading-tight">Axsem Assistant</p>
                <p className="truncate text-xs opacity-85">Services, products &amp; info</p>
              </div>
              <button type="button" onClick={restart} aria-label="Restart chat" className="chat-tool"><RotateCcw className="size-4" aria-hidden /></button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Minimise chat" className="chat-tool"><Minus className="size-4" aria-hidden /></button>
              <button type="button" onClick={end} aria-label="Close chat" className="chat-tool"><X className="size-4" aria-hidden /></button>
            </header>

            <div ref={log} className="chat-log" aria-live="polite" data-lenis-prevent>
              <p className="chat-msg">{GREETING}</p>
              {messages.length === 0 && QUESTIONS.map((question, i) => (
                <motion.button key={question} type="button" onClick={() => send(question)} className="chat-ask" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.08 }}>{question}</motion.button>
              ))}
              {messages.map((message, i) => (
                <motion.p key={i} className={message.mine ? "chat-msg chat-mine" : "chat-msg"} initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}>{message.text}</motion.p>
              ))}
              {typing && <p className="chat-msg chat-typing" aria-label="Assistant is typing"><i /><i /><i /></p>}
            </div>

            <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
              <input ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={LIMIT} placeholder="Ask about Axsem..." aria-label="Your message" />
              <button type="submit" disabled={!draft.trim() || typing} aria-label="Send message"><Send className="size-4" aria-hidden /></button>
            </form>
            <p className="chat-foot">
              <span className="flex items-center gap-1.5"><img src="/brand/logo-64.png" alt="" width="18" height="18" className="rounded-full" />© {YEAR} Axsem Softwares Pvt. Ltd.</span>
              <span>{draft.length}/{LIMIT}</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}

      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close chat" : "Ask us"} className={open ? "chat-toggle chat-toggle-open" : "chat-toggle"}>
        {open ? <X className="size-6" aria-hidden /> : <><MessageCircle className="size-5" aria-hidden /><span className="chat-label">Ask Us</span></>}
      </button>
    </>
  );
}
