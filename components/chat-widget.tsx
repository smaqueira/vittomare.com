"use client";

import { useEffect, useRef, useState } from "react";
import { SITE, waLink } from "@/lib/site";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

export interface ChatProduct {
  name: string;
  description?: string;
  price?: number;
  unit?: string;
  category?: string;
}

const CHAT_API = "https://app.vittomare.com/api/chat";

/** Chat de consultas con IA — responde con el catálogo real del sitio. */
export function ChatWidget({ products }: { products: ChatProduct[] }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing, open]);

  async function send() {
    const text = input.trim();
    if (!text || typing) return;
    const next: Msg[] = [...msgs, { role: "user", content: text }];
    setMsgs(next);
    setInput("");
    setTyping(true);
    try {
      const res = await fetch(CHAT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next,
          products,
          company: { name: SITE.name, description: SITE.description },
        }),
      });
      const data = await res.json();
      setMsgs((m) => [...m, { role: "assistant", content: data.reply || "Escribinos por WhatsApp 🙌" }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "No pude responder. Escribinos por WhatsApp 🙌" }]);
    }
    setTyping(false);
  }

  return (
    <>
      {/* Botón flotante (encima del de WhatsApp, con separación) */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir chat de consultas"
          className="fixed z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#5BAAB0] text-white shadow-[0_8px_30px_rgba(91,170,176,0.4)] transition-transform hover:scale-105 group"
          style={{ bottom: "calc(1.25rem + 3.5rem + 1.25rem)", right: "1.25rem" }}
        >
          {/* Tooltip */}
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-[#0D1326] px-3 py-1.5 text-xs font-medium text-[#E6ECEF] opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
            Consultá precios
          </span>
          {/* Chat bubble + sparkle (IA) */}
          <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7">
            {/* Burbuja principal */}
            <path
              d="M4 6.5C4 5.12 5.12 4 6.5 4h15C22.88 4 24 5.12 24 6.5v10c0 1.38-1.12 2.5-2.5 2.5H10l-5 4.5V19H6.5C5.12 19 4 17.88 4 16.5v-10Z"
              fill="white"
              fillOpacity={0.95}
            />
            {/* Estrella / chispa IA — arriba derecha */}
            <g transform="translate(17.5,3)">
              <path d="M3 0 L3.6 2.4 L6 3 L3.6 3.6 L3 6 L2.4 3.6 L0 3 L2.4 2.4Z" fill="white" fillOpacity={0.95} />
            </g>
            {/* Puntitos en la burbuja */}
            <circle cx="10" cy="11.5" r="1.2" fill="#5BAAB0" />
            <circle cx="14" cy="11.5" r="1.2" fill="#5BAAB0" />
            <circle cx="18" cy="11.5" r="1.2" fill="#5BAAB0" />
          </svg>
        </button>
      )}

      {/* Panel */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[480px] w-[min(360px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-[#E6ECEF]/20 bg-[#0D1326] shadow-2xl md:bottom-8 md:right-8">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#5BAAB0] px-4 py-3">
            <div>
              <div className="text-sm font-bold text-white">💬 {SITE.name}</div>
              <div className="text-xs text-white/80">Preguntá por productos, precios y envíos</div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Cerrar chat" className="text-lg text-white">
              ✕
            </button>
          </div>

          {/* Mensajes */}
          <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-3.5">
            {msgs.length === 0 && (
              <div className="mt-5 text-center text-xs text-[#8ED0D3]">
                👋 ¡Hola! Consultame por productos, precios, envíos o cómo pedir.
              </div>
            )}
            {msgs.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "max-w-[82%] self-end whitespace-pre-wrap rounded-2xl rounded-br-sm bg-[#5BAAB0] px-3.5 py-2 text-sm text-white"
                    : "max-w-[82%] self-start whitespace-pre-wrap rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2 text-sm text-[#E6ECEF]"
                }
              >
                {m.content}
              </div>
            ))}
            {typing && (
              <div className="self-start rounded-2xl bg-white/10 px-3.5 py-2 text-sm text-[#8ED0D3]">escribiendo...</div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Derivación a WhatsApp */}
          <a
            href={waLink("Hola Vitto Mare, tengo una consulta.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-3.5 mb-2 rounded-lg bg-[#1faa59]/15 px-3 py-1.5 text-center text-xs font-semibold text-[#1faa59]"
          >
            ¿Preferís hablar con una persona? Escribinos por WhatsApp →
          </a>

          {/* Input */}
          <div className="flex gap-2 border-t border-white/10 p-2.5">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") send();
              }}
              placeholder="Escribí tu consulta..."
              className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-[#E6ECEF] outline-none placeholder:text-[#E6ECEF]/40"
            />
            <button
              onClick={send}
              disabled={typing || !input.trim()}
              className="rounded-xl bg-[#5BAAB0] px-4 font-bold text-white disabled:opacity-50"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
