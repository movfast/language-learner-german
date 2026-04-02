"use client";

import { useState, useCallback } from "react";
import type { Story } from "@/lib/types";
import { TranslatableWord } from "./TranslatableWord";
import Link from "next/link";

const levelColors: Record<string, string> = {
  A1: "bg-a1",
  A2: "bg-a2",
  B1: "bg-b1",
  B2: "bg-b2",
  C1: "bg-c1",
  C2: "bg-c2",
};

function getFullText(story: Story): string {
  return story.paragraphs
    .map((para) =>
      para.sentences.map((sent) => sent.map((w) => w.german).join(" ")).join(" ")
    )
    .join("\n\n");
}

function getParagraphText(story: Story, paraIndex: number): string {
  const para = story.paragraphs[paraIndex];
  return para.sentences.map((sent) => sent.map((w) => w.german).join(" ")).join(" ");
}

export function StoryReader({ story }: { story: Story }) {
  const [speaking, setSpeaking] = useState(false);
  const [activePara, setActivePara] = useState<number | null>(null);

  const stopSpeaking = useCallback(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setActivePara(null);
  }, []);

  const speakParagraph = useCallback(
    (paraIndex: number) => {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();

      const text = getParagraphText(story, paraIndex);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.8;

      const voices = window.speechSynthesis.getVoices();
      const deVoice = voices.find((v) => v.lang.startsWith("de"));
      if (deVoice) utterance.voice = deVoice;

      utterance.onstart = () => {
        setSpeaking(true);
        setActivePara(paraIndex);
      };
      utterance.onend = () => {
        setSpeaking(false);
        setActivePara(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [story]
  );

  const speakAll = useCallback(() => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    const text = getFullText(story);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.8;

    const voices = window.speechSynthesis.getVoices();
    const deVoice = voices.find((v) => v.lang.startsWith("de"));
    if (deVoice) utterance.voice = deVoice;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => {
      setSpeaking(false);
      setActivePara(null);
    };

    window.speechSynthesis.speak(utterance);
  }, [story]);

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/reading"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark"
      >
        &#8592; Back to stories
      </Link>

      <div className="mb-8 flex items-center gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold text-white ${
            levelColors[story.level] || "bg-accent"
          }`}
        >
          {story.level}
        </span>
        <h1 className="text-3xl font-black text-fg">{story.title}</h1>
      </div>

      <p className="mb-8 text-muted">{story.description}</p>

      {/* Read aloud controls */}
      <div className="mb-6 flex items-center gap-3">
        {speaking ? (
          <button
            onClick={stopSpeaking}
            className="inline-flex items-center gap-2 rounded-full bg-red px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red/80"
          >
            &#9632; Stop
          </button>
        ) : (
          <button
            onClick={speakAll}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
          >
            &#9654; Read Aloud
          </button>
        )}
        <span className="text-xs text-muted">
          Click to hear the full story, or hover a paragraph and click its speaker icon
        </span>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-8">
        <p className="mb-6 text-xs text-muted">
          Hover over any word to see its English translation
        </p>
        {story.paragraphs.map((para, pi) => (
          <div
            key={pi}
            className={`group relative mb-6 rounded-lg p-2 transition-colors last:mb-0 ${
              activePara === pi ? "bg-accent-lightest" : "hover:bg-accent-lightest/50"
            }`}
          >
            {/* Paragraph speaker button */}
            <button
              onClick={() =>
                speaking && activePara === pi ? stopSpeaking() : speakParagraph(pi)
              }
              className="absolute -left-2 top-1 hidden h-7 w-7 items-center justify-center rounded-full bg-accent text-xs text-white shadow group-hover:flex"
              aria-label={`Read paragraph ${pi + 1} aloud`}
            >
              {speaking && activePara === pi ? "■" : "🔊"}
            </button>

            <p className="text-lg leading-relaxed">
              {para.sentences.map((sentence, si) => (
                <span key={si}>
                  {sentence.map((word, wi) => (
                    <span key={wi}>
                      <TranslatableWord word={word} />
                      {wi < sentence.length - 1 ? " " : ""}
                    </span>
                  ))}
                  {si < para.sentences.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
