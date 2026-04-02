"use client";

import { useState, useRef, useEffect } from "react";
import { findResponse, defaultResponses } from "@/data/chat-responses";

interface Message {
  id: number;
  text: string;
  textEn?: string;
  sender: "user" | "bot";
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: "Hallo! Ich bin Deutsch-Bot. Sprechen Sie mit mir auf Deutsch oder Englisch!",
      textEn: "Hello! I'm Deutsch-Bot. Talk to me in German or English!",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const [showTranslations, setShowTranslations] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const defaultIdx = useRef(0);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: input.trim(),
      sender: "user",
    };

    const match = findResponse(input);
    let botMsg: Message;

    if (match) {
      botMsg = {
        id: Date.now() + 1,
        text: match.responseDe,
        textEn: match.responseEn,
        sender: "bot",
      };
    } else {
      const fallback =
        defaultResponses[defaultIdx.current % defaultResponses.length];
      defaultIdx.current++;
      botMsg = {
        id: Date.now() + 1,
        text: fallback.responseDe,
        textEn: fallback.responseEn,
        sender: "bot",
      };
    }

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  }

  function speakText(text: string) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.85;
    const voices = window.speechSynthesis.getVoices();
    const deVoice = voices.find((v) => v.lang.startsWith("de"));
    if (deVoice) utterance.voice = deVoice;
    window.speechSynthesis.speak(utterance);
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg transition-transform hover:scale-110 hover:bg-accent-dark"
        aria-label="Open chat"
      >
        {open ? "✕" : "💬"}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[500px] w-[360px] flex-col rounded-2xl border border-border bg-surface shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between rounded-t-2xl bg-accent px-4 py-3 text-white">
            <div>
              <p className="font-bold">Deutsch-Bot</p>
              <p className="text-xs opacity-80">Practice German conversation</p>
            </div>
            <button
              onClick={() => setShowTranslations(!showTranslations)}
              className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-medium transition-colors hover:bg-white/30"
            >
              {showTranslations ? "Hide EN" : "Show EN"}
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`group relative max-w-[80%] rounded-2xl px-4 py-2.5 ${
                    msg.sender === "user"
                      ? "bg-accent text-white"
                      : "bg-accent-lightest text-fg"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  {msg.textEn && showTranslations && (
                    <p className={`mt-1 text-xs ${msg.sender === "user" ? "text-white/70" : "text-muted"}`}>
                      {msg.textEn}
                    </p>
                  )}
                  {msg.sender === "bot" && (
                    <button
                      onClick={() => speakText(msg.text)}
                      className="absolute -right-2 -top-2 hidden h-6 w-6 items-center justify-center rounded-full bg-accent text-xs text-white shadow group-hover:flex"
                      aria-label="Read aloud"
                    >
                      🔊
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="flex gap-2 border-t border-border p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Schreiben Sie etwas..."
              className="flex-1 rounded-xl border border-border bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-accent px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
            >
              →
            </button>
          </form>
        </div>
      )}
    </>
  );
}
