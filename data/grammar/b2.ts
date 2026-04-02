import type { GrammarCard } from "@/lib/types";

export const b2Grammar: GrammarCard[] = [
  {
    id: "b2-gram-001",
    title: "Konjunktiv I (Reported Speech)",
    level: "B2",
    explanation:
      "Konjunktiv I is primarily used in indirect (reported) speech, especially in formal writing and journalism. It signals that the speaker is reporting what someone else said without asserting its truth. It is formed from the infinitive stem plus special endings.",
    rules: [
      "Formation: infinitive stem + -e, -est, -e, -en, -et, -en (e.g. er sage, er habe, er sei)",
      "If Konjunktiv I is identical to the indicative, use Konjunktiv II instead (e.g. 'sie haben' → 'sie hätten')",
      "'sein' is the most distinct: ich sei, du sei(e)st, er/sie/es sei, wir seien, ihr seiet, sie seien",
      "Common in newspapers: 'Der Minister sagte, er sei zuversichtlich.' (The minister said he was confident.)",
    ],
    examples: [
      { german: "Er sagte, er sei krank.", english: "He said he was sick." },
      { german: "Sie behauptete, sie habe nichts gewusst.", english: "She claimed she had known nothing." },
      { german: "Der Sprecher erklärte, die Lage sei unter Kontrolle.", english: "The spokesperson stated that the situation was under control." },
    ],
    tip: "Konjunktiv I is rare in everyday speech but essential for reading newspapers and academic texts. In conversation, Germans usually use 'würde + infinitive' or Konjunktiv II instead.",
  },
  {
    id: "b2-gram-002",
    title: "Extended Participial Attributes",
    level: "B2",
    explanation:
      "German allows complex adjective-like phrases (participial attributes) to be placed before a noun. These can replace relative clauses and are common in formal, academic, and journalistic writing. They can become very long, which is a hallmark of advanced German style.",
    rules: [
      "Present participle (Partizip I): verb stem + -d + adjective ending (e.g. 'der laufende Motor' = the running engine)",
      "Past participle (Partizip II): ge- + stem + -t/-en + adjective ending (e.g. 'der geschriebene Brief' = the written letter)",
      "Modifiers are placed between the article and the participle: 'der gestern geschriebene Brief' = the letter written yesterday",
      "Equivalent to a relative clause: 'der Brief, der gestern geschrieben wurde' = 'der gestern geschriebene Brief'",
    ],
    examples: [
      { german: "Der gestern geschriebene Brief ist angekommen.", english: "The letter written yesterday has arrived." },
      { german: "Die seit Jahren andauernde Debatte wurde endlich beigelegt.", english: "The debate that had been ongoing for years was finally settled." },
      { german: "Das von der Regierung vorgeschlagene Gesetz stieß auf Kritik.", english: "The law proposed by the government met with criticism." },
    ],
    tip: "When reading, look for the article at the start and the noun at the end — everything in between is the participial attribute. When writing, keep them short to avoid confusion.",
  },
  {
    id: "b2-gram-003",
    title: "Nominalization",
    level: "B2",
    explanation:
      "German frequently turns verbs, adjectives, and other words into nouns (nominalization). Nominalized verbs are always neuter and take the article 'das'. Nominalized adjectives take an article and decline like adjectives. This is extremely common in formal and academic German.",
    rules: [
      "Verbs become neuter nouns with 'das': das Lesen (reading), das Schreiben (writing), das Lernen (learning)",
      "Adjectives become nouns and keep adjective endings: der Alte (the old man), die Kranke (the sick woman), das Gute (the good)",
      "Nominalized verbs often replace entire clauses: 'Das Rauchen ist verboten.' instead of 'Es ist verboten zu rauchen.'",
      "Preposition + nominalized verb is very common: 'beim Lesen' (while reading), 'zum Schreiben' (for writing)",
    ],
    examples: [
      { german: "Das Lesen erweitert den Horizont.", english: "Reading broadens the horizon." },
      { german: "Beim Autofahren sollte man nicht telefonieren.", english: "One should not make phone calls while driving." },
      { german: "Das Wichtigste ist, gesund zu bleiben.", english: "The most important thing is to stay healthy." },
    ],
    tip: "Whenever you see a capitalized word after 'das', 'beim', or 'zum', it is likely a nominalized verb. This is one of the most productive word-formation processes in German.",
  },
  {
    id: "b2-gram-004",
    title: "Double Infinitive",
    level: "B2",
    explanation:
      "When modal verbs (können, müssen, dürfen, sollen, wollen, mögen) or certain other verbs (lassen, sehen, hören) are used in the perfect tense, the past participle is replaced by the infinitive form. This creates a 'double infinitive' construction at the end of the clause.",
    rules: [
      "Instead of 'gekonnt', 'gemusst', etc., the infinitive is used: 'Er hat kommen können.' (He was able to come.)",
      "The auxiliary 'haben' is always used (not 'sein'), even with verbs of motion: 'Sie hat gehen müssen.'",
      "In subordinate clauses, the auxiliary precedes the double infinitive: 'weil er hat kommen können'",
      "Also applies to 'lassen', 'sehen', 'hören': 'Ich habe ihn singen hören.' (I heard him sing.)",
    ],
    examples: [
      { german: "Er hat nicht kommen können.", english: "He was not able to come." },
      { german: "Sie hat den Arzt rufen lassen.", english: "She had the doctor called." },
      { german: "Wir haben das leider nicht verhindern können.", english: "Unfortunately, we were not able to prevent that." },
    ],
    tip: "The double infinitive always goes to the very end of the sentence. In subordinate clauses, the word order can feel unusual — the conjugated verb comes before the double infinitive, not after it.",
  },
  {
    id: "b2-gram-005",
    title: "Es as Placeholder",
    level: "B2",
    explanation:
      "'Es' has several grammatical functions beyond the simple pronoun 'it'. It can serve as a placeholder subject (Platzhalter-es), as part of impersonal constructions, or as a correlate for a subordinate clause. Understanding these uses is key to mastering advanced sentence structures.",
    rules: [
      "Impersonal passive: 'Es wird hier nicht geraucht.' (There is no smoking here.) — 'es' disappears if another element comes first",
      "Weather and natural phenomena: 'Es regnet.' (It's raining.) — 'es' is the true subject",
      "Fixed expressions: 'Es gibt...' (There is/are...), 'Es geht mir gut.' (I'm doing well.)",
      "Correlate-es introduces a clause: 'Es freut mich, dass...' (It pleases me that...) — 'es' anticipates the 'dass' clause",
    ],
    examples: [
      { german: "Es wird getanzt.", english: "There is dancing. / People are dancing." },
      { german: "Es gibt viele Möglichkeiten.", english: "There are many possibilities." },
      { german: "Es ist wichtig, dass wir pünktlich sind.", english: "It is important that we are on time." },
    ],
    tip: "Test whether 'es' is a true subject or a placeholder by moving another element to the front. If 'es' disappears ('Hier wird nicht geraucht'), it was a placeholder. If it stays ('Es regnet' → you cannot say *'Heute regnet'), it is a true subject.",
  },
  {
    id: "b2-gram-006",
    title: "Advanced Passive",
    level: "B2",
    explanation:
      "Beyond the standard Vorgangspassiv (werden + Partizip II), German has the Zustandspassiv (sein + Partizip II) to describe a state resulting from an action. Understanding the difference between the two passives is essential for precise expression.",
    rules: [
      "Vorgangspassiv (process): 'Die Tür wird geöffnet.' (The door is being opened.) — focuses on the action",
      "Zustandspassiv (state): 'Die Tür ist geöffnet.' (The door is open.) — focuses on the result",
      "Zustandspassiv uses 'sein' + Partizip II: 'Das Problem ist gelöst.' (The problem is solved.)",
      "Past tense Zustandspassiv: 'Die Tür war geöffnet.' (The door was open.)",
    ],
    examples: [
      { german: "Der Brief wird gerade geschrieben.", english: "The letter is being written right now." },
      { german: "Der Brief ist geschrieben.", english: "The letter is written (= finished)." },
      { german: "Das Museum war geschlossen, als wir ankamen.", english: "The museum was closed when we arrived." },
    ],
    tip: "Think of the Zustandspassiv as describing the 'after' picture. 'Die Tür wird geschlossen' = someone is closing it now. 'Die Tür ist geschlossen' = it is already closed.",
  },
  {
    id: "b2-gram-007",
    title: "Subordinate Clause Word Order",
    level: "B2",
    explanation:
      "In German subordinate clauses introduced by conjunctions like 'weil', 'obwohl', 'dass', 'wenn', 'als', 'nachdem', 'bevor', and others, the conjugated verb moves to the final position. This is one of the most distinctive features of German syntax.",
    rules: [
      "The conjugated verb goes to the end: 'Ich weiß, dass er morgen kommt.' (I know that he is coming tomorrow.)",
      "With separable verbs, the prefix and verb rejoin at the end: 'Ich weiß, dass er morgen ankommt.'",
      "With modal verbs, the modal goes last: 'Ich hoffe, dass ich kommen kann.'",
      "In perfect tense subordinate clauses: 'weil er nach Hause gegangen ist' (because he went home)",
    ],
    examples: [
      { german: "Ich bleibe zu Hause, weil es regnet.", english: "I am staying home because it is raining." },
      { german: "Obwohl er müde war, arbeitete er weiter.", english: "Although he was tired, he kept working." },
      { german: "Ich weiß nicht, ob sie das verstanden hat.", english: "I don't know whether she understood that." },
    ],
    tip: "When a subordinate clause comes first, the main clause starts with the verb: 'Weil es regnet, bleibe ich zu Hause.' The two verbs end up next to each other, separated by a comma.",
  },
  {
    id: "b2-gram-008",
    title: "Prepositional Verbs",
    level: "B2",
    explanation:
      "Many German verbs require a specific preposition to complete their meaning, and the preposition determines the case of the following noun. These verb-preposition combinations (Funktionsverbgefüge) must be learned as fixed units, as the preposition often cannot be predicted from the English translation.",
    rules: [
      "sich freuen auf + Akk. (to look forward to): 'Ich freue mich auf den Urlaub.'",
      "sich freuen über + Akk. (to be happy about): 'Ich freue mich über das Geschenk.'",
      "warten auf + Akk. (to wait for): 'Wir warten auf den Bus.'",
      "denken an + Akk. (to think of): 'Ich denke oft an meine Kindheit.'",
    ],
    examples: [
      { german: "Sie freut sich auf die Ferien.", english: "She is looking forward to the holidays." },
      { german: "Er hat sich über das Ergebnis gefreut.", english: "He was pleased about the result." },
      { german: "Ich denke oft an dich.", english: "I often think of you." },
    ],
    tip: "The preposition can completely change the meaning: 'sich freuen auf' (look forward to) vs. 'sich freuen über' (be happy about). Keep a list of verb + preposition + case combinations and review them regularly.",
  },
];
