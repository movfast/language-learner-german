import type { GrammarCard } from "@/lib/types";

export const c1Grammar: GrammarCard[] = [
  {
    id: "c1-gram-001",
    title: "Subjunctive in Conditional Clauses",
    level: "C1",
    explanation:
      "Konjunktiv II is used in conditional (hypothetical) sentences to express unreal conditions and their consequences. German distinguishes between present unreal conditions (Konjunktiv II Präsens) and past unreal conditions (Konjunktiv II Plusquamperfekt), the latter expressing regret or missed opportunities.",
    rules: [
      "Present unreal: 'Wenn ich reich wäre, würde ich reisen.' (If I were rich, I would travel.)",
      "Past unreal: 'Wenn ich es gewusst hätte, hätte ich anders gehandelt.' (If I had known, I would have acted differently.)",
      "Common strong verb forms: wäre, hätte, käme, ginge, wüsste, könnte, müsste, dürfte",
      "For most other verbs, use 'würde + infinitive': 'Wenn er käme...' or 'Wenn er kommen würde...'",
    ],
    examples: [
      { german: "Wenn ich mehr Zeit hätte, würde ich ein Buch schreiben.", english: "If I had more time, I would write a book." },
      { german: "Hätte ich das gewusst, wäre ich nicht gekommen.", english: "Had I known that, I would not have come." },
      { german: "Wenn es nicht so teuer wäre, würden wir öfter ins Theater gehen.", english: "If it weren't so expensive, we would go to the theater more often." },
    ],
    tip: "In past unreal conditionals, 'wenn' can be omitted and the verb moves to the first position: 'Hätte ich das gewusst, ...' This inversion style is common in formal writing and sounds more elegant.",
  },
  {
    id: "c1-gram-002",
    title: "Participle Clauses",
    level: "C1",
    explanation:
      "Participle clauses (Partizipialkonstruktionen) use a participle phrase instead of a full subordinate clause. They are concise and common in literary and formal German. Both present participles (Partizip I) and past participles (Partizip II) can be used.",
    rules: [
      "Partizip II clause: 'Angekommen in Berlin, besuchte er das Museum.' (Having arrived in Berlin, he visited the museum.)",
      "Partizip I clause: 'Lächelnd verließ sie den Raum.' (Smiling, she left the room.)",
      "The subject of the participle clause must match the subject of the main clause",
      "These constructions are more common in written German than in spoken German",
    ],
    examples: [
      { german: "Angekommen in Berlin, besuchte er sofort das Brandenburger Tor.", english: "Having arrived in Berlin, he immediately visited the Brandenburg Gate." },
      { german: "Tief beeindruckt von der Aufführung, applaudierte das Publikum minutenlang.", english: "Deeply impressed by the performance, the audience applauded for minutes." },
      { german: "Nicht wissend, was er tun sollte, blieb er einfach stehen.", english: "Not knowing what to do, he simply stood still." },
    ],
    tip: "Participle clauses add elegance to your writing but should not be overused. Make sure the implied subject is unambiguous — a dangling participle is a common error even for native speakers.",
  },
  {
    id: "c1-gram-003",
    title: "Advanced Connectors",
    level: "C1",
    explanation:
      "At the C1 level, mastering advanced connectors (Konnektoren) is essential for creating sophisticated, cohesive texts. These include formal conjunctional adverbs and complex conjunctions that signal logical relationships between ideas.",
    rules: [
      "nichtsdestotrotz / nichtsdestoweniger (nevertheless): position 1 or mid-sentence, verb-second in main clause",
      "infolgedessen (as a result): 'Die Nachfrage sank. Infolgedessen mussten Stellen abgebaut werden.'",
      "demzufolge (accordingly, consequently): 'Er war abwesend, demzufolge konnte er nicht abstimmen.'",
      "These adverbs take position 1 with inverted word order, or position 3+ without inversion",
    ],
    examples: [
      { german: "Die Kosten sind gestiegen; nichtsdestotrotz wurde das Projekt fortgesetzt.", english: "Costs have risen; nevertheless, the project was continued." },
      { german: "Die Brücke wurde beschädigt. Infolgedessen musste der Verkehr umgeleitet werden.", english: "The bridge was damaged. As a result, traffic had to be diverted." },
      { german: "Die Studie weist methodische Mängel auf; demzufolge sind die Ergebnisse mit Vorsicht zu interpretieren.", english: "The study has methodological shortcomings; accordingly, the results should be interpreted with caution." },
    ],
    tip: "Using advanced connectors appropriately is one of the clearest markers of C1-level writing. Practice inserting them into your texts, but always ensure the logical relationship they signal is accurate.",
  },
  {
    id: "c1-gram-004",
    title: "Nominal Style vs Verbal Style",
    level: "C1",
    explanation:
      "German academic and bureaucratic writing tends toward 'Nominalstil' (nominal style), where actions are expressed as nouns rather than verbs. Understanding both styles is crucial: nominal style is expected in formal writing, while verbal style is clearer and preferred in everyday communication.",
    rules: [
      "Nominal: 'die Durchführung des Experiments' → Verbal: 'das Experiment durchführen'",
      "Nominal: 'unter Berücksichtigung aller Faktoren' → Verbal: 'alle Faktoren berücksichtigen'",
      "Common suffixes for nominalization: -ung (die Entwicklung), -keit/-heit (die Möglichkeit), -tion (die Produktion)",
      "Nominal style uses many prepositional phrases: 'nach Prüfung der Unterlagen' (after examining the documents)",
    ],
    examples: [
      { german: "Die Durchführung der Untersuchung erfolgte unter strengen Auflagen.", english: "The execution of the investigation took place under strict conditions." },
      { german: "Unter Einbeziehung aller Beteiligten wurde eine Lösung erarbeitet.", english: "A solution was developed with the involvement of all parties." },
      { german: "Nach Abschluss der Verhandlungen kam es zur Unterzeichnung des Vertrags.", english: "After the conclusion of negotiations, the contract was signed." },
    ],
    tip: "For exams and academic writing, practice converting verbal sentences to nominal style and vice versa. In your own texts, aim for a balance — too much nominal style makes writing dense and hard to read.",
  },
  {
    id: "c1-gram-005",
    title: "Modal Particles",
    level: "C1",
    explanation:
      "Modal particles (Abtönungspartikeln) are small, unstressed words that convey the speaker's attitude, soften or strengthen statements, express surprise, impatience, or obviousness. They are ubiquitous in spoken German and essential for sounding natural, but they have no direct English equivalents.",
    rules: [
      "'ja' (as particle): implies shared knowledge: 'Das ist ja bekannt.' (That is well known, as we all know.)",
      "'doch' (as particle): contradicts or reassures: 'Komm doch mit!' (Do come along!) / 'Das stimmt doch nicht!' (That's not true!)",
      "'mal' softens requests: 'Schau mal!' (Take a look!) / 'Kannst du mir mal helfen?' (Could you help me?)",
      "'halt/eben' express resignation or inevitability: 'Das ist halt so.' (That's just how it is.)",
    ],
    examples: [
      { german: "Das ist ja interessant!", english: "Well, that is interesting!" },
      { german: "Setz dich doch hin!", english: "Do sit down! (encouraging)" },
      { german: "Kannst du mal kurz kommen?", english: "Could you come here for a moment?" },
    ],
    tip: "Modal particles cannot be learned from rules alone — immerse yourself in spoken German through podcasts, films, and conversations. Start by using 'mal' to soften requests and 'doch' for emphasis; these are the most versatile.",
  },
  {
    id: "c1-gram-006",
    title: "Complex Sentence Structures",
    level: "C1",
    explanation:
      "German has several correlative conjunctions and complex structures that create sophisticated sentence patterns. Mastering these allows you to express comparative, contrastive, and cumulative relationships with precision.",
    rules: [
      "'je ... desto/umso': the more ... the more: 'Je mehr man übt, desto besser wird man.'",
      "'nicht nur ... sondern auch': not only ... but also: 'Er spricht nicht nur Deutsch, sondern auch Französisch.'",
      "'weder ... noch': neither ... nor: 'Weder der Preis noch die Qualität waren zufriedenstellend.'",
      "'sowohl ... als auch': both ... and: 'Sowohl die Mitarbeiter als auch die Geschäftsführung stimmten zu.'",
    ],
    examples: [
      { german: "Je länger man wartet, desto schwieriger wird die Entscheidung.", english: "The longer one waits, the more difficult the decision becomes." },
      { german: "Er hat nicht nur sein Studium abgeschlossen, sondern auch eine Firma gegründet.", english: "He not only completed his studies but also founded a company." },
      { german: "Weder das Wetter noch die Umstände konnten sie aufhalten.", english: "Neither the weather nor the circumstances could stop her." },
    ],
    tip: "In 'je ... desto' sentences, watch the word order carefully: after 'je', the verb goes to the end (subordinate clause); after 'desto', the verb comes second (main clause with inversion).",
  },
];
