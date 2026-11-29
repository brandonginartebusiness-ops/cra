"use client";

import { useState, useRef, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import StickyMobileCTA from "@/components/layout/StickyMobileCTA";
import { usePathname } from "next/navigation";
import { WA_LINK, WA_LINK_ES, WhatsAppIcon } from "@/components/layout/WhatsAppFAB";
import { isHumanOrStopRequest } from "@/lib/chatControl";
import { trackEvent } from "@/lib/tracking";

interface Message {
  role: "user" | "assistant";
  content: string;
}

// Shared X / chat-bubble icon swap used by both the desktop trigger and the
// mobile launcher (the launcher reuses it for two different "closed" states:
// closing the chat panel vs. closing the expanded dial).
function ToggleIcon({ closed }: { closed: boolean }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {closed ? (
        <m.svg
          key="close"
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </m.svg>
      ) : (
        <m.svg
          key="chat"
          initial={{ rotate: 90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: -90, opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </m.svg>
      )}
    </AnimatePresence>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [dialOpen, setDialOpen] = useState(false);
  const pathname = usePathname();
  const spanish = pathname === "/es" || pathname.startsWith("/es/");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const requestRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const desktopTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  // Opt-out is local to this browser session. It does not send a message or
  // pretend that a staff member has joined this automated chat.
  useEffect(() => {
    try {
      if (sessionStorage.getItem("cra_chat_paused") === "1") {
        pausedRef.current = true;
        setPaused(true);
      }
    } catch { /* Local state still honors Stop when storage is denied. */ }
    return () => requestRef.current?.abort();
  }, []);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Focus input when opened
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 350);
    return () => clearTimeout(timer);
  }, [open]);

  // Escape closes the panel and returns focus to whichever trigger button
  // is visible — the panel isn't a focus trap, but it still needs a
  // keyboard-only way to dismiss it and somewhere for focus to land after.
  useEffect(() => {
    if (!open && !dialOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOpen(false);
      setDialOpen(false);
      desktopTriggerRef.current?.focus();
      mobileTriggerRef.current?.focus();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, dialOpen]);

  function pauseChat(text?: string) {
    if (pausedRef.current) return;
    pausedRef.current = true;
    requestRef.current?.abort();
    requestRef.current = null;
    setLoading(false);
    setPaused(true);
    setInput("");
    if (text) setMessages((current) => [...current, { role: "user", content: text }]);
    try { sessionStorage.setItem("cra_chat_paused", "1"); } catch { /* Local fallback. */ }
    trackEvent("chat_human_requested", { locale: spanish ? "es" : "en" });
  }

  async function handleSend() {
    const text = input.trim();
    if (!text || pausedRef.current) return;
    if (isHumanOrStopRequest(text)) {
      pauseChat(text);
      return;
    }
    if (loading || requestRef.current) return;

    const userMsg: Message = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    const controller = new AbortController();
    requestRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          history: messages,
        }),
      });
      const data = await res.json();
      if (controller.signal.aborted || pausedRef.current) return;
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: data.reply ?? data.error ?? (spanish ? "Ocurrió un error. Inténtelo de nuevo." : "Something went wrong. Please try again."),
        },
      ]);
    } catch {
      if (controller.signal.aborted || pausedRef.current) return;
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: spanish ? "Problema de conexión. Inténtelo de nuevo o llámenos al (305) 733-1670." : "Connection issue. Please try again or call us at (305) 733-1670.",
        },
      ]);
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
        setLoading(false);
      }
    }
  }

  function handleKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function formatText(text: string) {
    // Escape HTML first to prevent XSS, then apply safe markdown-like transforms
    const escaped = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;");
    return escaped
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br />");
  }

  function toggleMainButton() {
    if (open) {
      setOpen(false);
      return;
    }
    setDialOpen((d) => !d);
  }

  const dialClosedIcon = open || dialOpen;

  return (
    <>
      {/* Desktop floating button — unchanged behavior, own corner */}
      <div className="floating-cta hidden md:block fixed bottom-6 right-6 z-50 w-14 h-14">
        <button
          ref={desktopTriggerRef}
          onClick={() => setOpen(!open)}
          aria-label={open ? (spanish ? "Cerrar chat" : "Close chat") : (spanish ? "Abrir chat" : "Open chat")}
          className="relative w-14 h-14 rounded-full bg-[#2563eb] text-white shadow-[0_4px_24px_rgba(37,99,235,0.35)] flex items-center justify-center hover:scale-105 hover:opacity-90 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <ToggleIcon closed={open} />
        </button>
      </div>

      {/* Secondary contacts share the bottom bar, leaving content unobstructed at rest. */}
      <StickyMobileCTA>
        <button
          ref={mobileTriggerRef}
          onClick={toggleMainButton}
          aria-label={open ? (spanish ? "Cerrar chat" : "Close chat") : dialOpen ? (spanish ? "Cerrar opciones" : "Close contact options") : (spanish ? "Más opciones de contacto" : "More contact options")}
          aria-expanded={dialOpen || open}
          aria-controls={open ? "claim-chat" : "contact-options"}
          className="flex min-h-12 w-12 shrink-0 flex-col items-center justify-center gap-0.5 rounded-lg text-cra-muted hover:bg-cra-bg"
        >
          <span aria-hidden="true" className="text-lg leading-none">{dialClosedIcon ? "×" : "···"}</span>
          <span className="text-[length:calc(0.65rem*var(--cra-type-scale))] font-semibold">{spanish ? "Más" : "More"}</span>
        </button>
      </StickyMobileCTA>
      <div id="contact-options" className="floating-cta fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-50 flex flex-col gap-3 md:hidden">
        <AnimatePresence>
          {dialOpen && !open && (
            <>
              <m.a
                key="wa-pill"
                href={spanish ? WA_LINK_ES : WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-2.5 h-12 pl-3 pr-4 rounded-full bg-white text-[#1a1a2e] shadow-[0_4px_20px_rgba(0,0,0,0.18)] text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366]/60"
              >
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#25d366] text-cra-bg flex items-center justify-center">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                WhatsApp
              </m.a>
              <m.button
                key="chat-pill"
                onClick={() => {
                  setOpen(true);
                  setDialOpen(false);
                }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15, delay: 0.04 }}
                className="flex items-center gap-2.5 h-12 pl-3 pr-4 rounded-full bg-white text-[#1a1a2e] shadow-[0_4px_20px_rgba(0,0,0,0.18)] text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]/60"
              >
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#2563eb] text-white flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </span>
                {spanish ? "Chatee con nosotros" : "Chat with us"}
              </m.button>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <m.div
            key="chat-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            id="claim-chat"
            role="dialog"
            aria-label={spanish ? "Chat de Claim Remedy AI" : "Claim Remedy AI chat"}
            className="floating-cta fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-3 md:bottom-24 md:right-6 z-50 w-[360px] max-w-[calc(100vw-1.5rem)] flex flex-col rounded-2xl overflow-hidden shadow-[0_8px_48px_rgba(0,0,0,0.14)] border border-[#1a1a2e]/10"
            style={{ height: "min(540px, calc(100dvh - 10rem))" }}
          >
            {/* Header */}
            <div className="bg-[#faf8f5] border-b border-[#1a1a2e]/10 px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#2563eb] flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1a1a2e] leading-none">Claim Remedy AI</p>
                <p className="text-xs text-[#0d9488] mt-0.5">{spanish ? "Orientación gratuita · Sin compromiso" : "Free claim guidance · No obligation"}</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <button type="button" aria-label={spanish ? "Cerrar panel de chat" : "Close chat panel"} onClick={() => { setOpen(false); desktopTriggerRef.current?.focus(); mobileTriggerRef.current?.focus(); }} className="flex h-11 w-11 items-center justify-center rounded-lg text-cra-text">×</button>
              </div>
            </div>

            <div className="border-b border-cra-text/10 bg-cra-card px-4 py-3 text-xs text-cra-muted">
              <p>{spanish ? "¿Prefiere hablar con una persona? Llame o escriba por WhatsApp." : "Prefer a real person? Call or message us on WhatsApp."}</p>
              <div className="mt-2 flex flex-wrap items-center gap-3 font-semibold">
                <a className="text-cra-blue underline underline-offset-2" href="tel:+13057331670">(305) 733-1670</a>
                <a className="text-cra-teal underline underline-offset-2" href={spanish ? WA_LINK_ES : WA_LINK} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                {!paused && <button type="button" onClick={() => pauseChat()} className="text-cra-muted underline underline-offset-2">{spanish ? "Detener IA" : "Stop AI"}</button>}
              </div>
            </div>

            {/* Messages */}
            <div role="log" aria-label={spanish ? "Mensajes del chat" : "Chat messages"} className="flex-1 overflow-y-auto bg-[#faf8f5] px-4 py-4 flex flex-col gap-3">
              {messages.length === 0 && !paused && <p className="rounded-xl border border-cra-text/10 bg-cra-card p-3 text-sm leading-relaxed text-cra-text">{spanish ? "Soy el asistente de IA de Claim Remedy. Puedo responder preguntas generales sobre reclamos. Cuénteme qué pasó, o escriba «persona» o «parar» para detener la IA." : "I’m Claim Remedy’s AI assistant. I can answer general claim questions. Tell me what happened, or type “human” or “stop” to pause AI replies."}</p>}
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#2563eb] text-white rounded-br-sm"
                        : "bg-[#ffffff] text-[#1a1a2e] rounded-bl-sm border border-[#1a1a2e]/8"
                    }`}
                    dangerouslySetInnerHTML={{ __html: formatText(msg.content) }}
                  />
                </div>
              ))}

              {paused && <div role="status" className="rounded-xl border border-cra-text/10 bg-cra-card p-3 text-sm leading-relaxed text-cra-text">
                <p>{spanish ? "La IA está detenida. No se enviarán más respuestas automáticas en este chat. Use el teléfono o WhatsApp de arriba para comunicarse con nuestro equipo; aún no se ha conectado una persona aquí." : "AI replies are paused. Use the phone or WhatsApp links above to reach our team; a staff member has not joined this chat."}</p>
                <button type="button" className="mt-3 font-semibold text-cra-blue underline underline-offset-2" onClick={() => {
                  pausedRef.current = false;
                  setPaused(false);
                  setMessages([]);
                  try { sessionStorage.removeItem("cra_chat_paused"); } catch { /* Local fallback. */ }
                  inputRef.current?.focus();
                }}>{spanish ? "Reanudar asistente de IA" : "Resume AI assistant"}</button>
              </div>}

              {/* Typing indicator */}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-[#ffffff] border border-[#1a1a2e]/8 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 items-center">
                    {[0, 0.2, 0.4].map((delay, i) => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-[#8888a0]"
                        style={{
                          animation: `bounce 1.2s ${delay}s infinite ease-in-out`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="bg-[#faf8f5] border-t border-[#1a1a2e]/10 px-3 py-3 flex gap-2 items-end">
              <textarea
                ref={inputRef}
                value={input}
                disabled={paused}
                maxLength={2000}
                onChange={(e) => {
                  setInput(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = Math.min(e.target.scrollHeight, 96) + "px";
                }}
                onKeyDown={handleKey}
                placeholder={spanish ? "Pregunte sobre su reclamo..." : "Ask about your claim..."}
                aria-label={spanish ? "Pregunte sobre su reclamo" : "Ask about your claim"}
                rows={1}
                className="flex-1 resize-none bg-[#ffffff] border border-[#1a1a2e]/10 rounded-xl px-3.5 py-2.5 text-sm text-[#1a1a2e] placeholder-[#8888a0] focus:outline-none focus:border-[#2563eb] transition-colors leading-relaxed"
                style={{ maxHeight: 96 }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || paused || (loading && !isHumanOrStopRequest(input))}
                className="flex-shrink-0 w-9 h-9 rounded-xl bg-[#2563eb] text-white flex items-center justify-center disabled:opacity-40 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]/60"
                aria-label={spanish ? "Enviar" : "Send"}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.269 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-4px); }
        }
      `}</style>
    </>
  );
}
