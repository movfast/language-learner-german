"use client";

import { useState, useRef, useEffect } from "react";
import { findResponse, defaultResponses } from "@/data/chat-responses";

interface Message {
  id: number;
  text: string;
  textEn?: string;
  sender: "user" | "bot";
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: "Hallo! Ich bin Deutsch-Bot. Willkommen zur Konversationsübung! Sprechen Sie mit mir auf Deutsch oder Englisch. Ich antworte immer auf Deutsch mit einer englischen Übersetzung.",
      textEn:
        "Hello! I'm Deutsch-Bot. Welcome to conversation practice! Talk to me in German or English. I always respond in German with an English translation.",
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

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-2 text-4xl font-black tracking-tight text-fg">Chat</h1>
      <p className="mb-8 text-lg text-muted">
        Practice German conversation with Deutsch-Bot. Type in German or English.
      </p>

      {/* Translation toggle */}
      <div className="mb-4 flex items-center gap-3">
        <button
          onClick={() => setShowTranslations(!showTranslations)}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
        >
          {showTranslations ? "Hide Translations" : "Show Translations"}
        </button>
        <span className="text-xs text-muted">
          Toggle English translations on bot messages
        </span>
      </div>

      {/* Chat area */}
      <div className="flex h-[500px] flex-col rounded-2xl border border-border bg-surface">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`group relative max-w-[75%] rounded-2xl px-5 py-3 ${
                  msg.sender === "user"
                    ? "bg-accent text-white"
                    : "bg-accent-lightest text-fg"
                }`}
              >
                <p>{msg.text}</p>
                {msg.textEn && showTranslations && (
                  <p
                    className={`mt-1.5 text-sm ${
                      msg.sender === "user" ? "text-white/70" : "text-muted"
                    }`}
                  >
                    {msg.textEn}
                  </p>
                )}
                {msg.sender === "bot" && (
                  <button
                    onClick={() => speakText(msg.text)}
                    className="absolute -right-3 -top-3 hidden h-8 w-8 items-center justify-center rounded-full bg-accent text-sm text-white shadow-md group-hover:flex"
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
        <form onSubmit={handleSend} className="flex gap-3 border-t border-border p-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Schreiben Sie etwas... (Type something...)"
            className="flex-1 rounded-xl border border-border bg-bg px-4 py-3 text-fg placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            autoFocus
          />
          <button
            type="submit"
            className="rounded-xl bg-accent px-6 py-3 font-bold text-white transition-colors hover:bg-accent-dark"
          >
            Send
          </button>
        </form>
      </div>

      {/* Conversation starters */}
      <div className="mt-6">
        <p className="mb-3 text-sm font-medium text-muted">Try saying:</p>
        <div className="flex flex-wrap gap-2">
          {[
            "Hallo!",
            "Wie geht es Ihnen?",
            "Ich heiße...",
            "Was ist Ihr Lieblingsessen?",
            "Ich möchte Deutsch lernen",
            "Wie ist das Wetter?",
          ].map((phrase) => (
            <button
              key={phrase}
              onClick={() => setInput(phrase)}
              className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-fg transition-colors hover:border-accent hover:bg-accent-lightest"
            >
              {phrase}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
