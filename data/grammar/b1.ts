import type { GrammarCard } from "@/lib/types";

export const b1Grammar: GrammarCard[] = [
  {
    id: "b1-gram-001",
    title: "Präteritum (Simple Past)",
    level: "B1",
    explanation:
      "The Präteritum (simple past) is used primarily in written German (newspapers, literature, formal reports) and with common verbs like 'sein', 'haben', and modal verbs in spoken German. Regular verbs add -te to the stem, while irregular verbs change their stem vowel.",
    rules: [
      "Regular verbs: stem + -te, -test, -te, -ten, -tet, -ten (ich machte, du machtest, er machte, wir machten)",
      "Irregular verbs change the stem vowel: gehen → ging, kommen → kam, sprechen → sprach",
      "sein: ich war, du warst, er war, wir waren, ihr wart, sie waren",
      "haben: ich hatte, du hattest, er hatte, wir hatten, ihr hattet, sie hatten",
      "Modal verbs lose the umlaut: können → konnte, müssen → musste, dürfen → durfte",
      "Mixed verbs change the stem AND add -te: denken → dachte, bringen → brachte, kennen → kannte",
    ],
    examples: [
      { german: "Es war einmal ein König.", english: "Once upon a time there was a king." },
      { german: "Sie ging jeden Tag in den Park.", english: "She went to the park every day." },
      { german: "Wir hatten keine Zeit.", english: "We had no time." },
    ],
    tip: "In spoken German, use Perfekt for most verbs but Präteritum for 'sein' (war), 'haben' (hatte), and modal verbs (konnte, musste, etc.). In writing, the Präteritum is standard.",
  },
  {
    id: "b1-gram-002",
    title: "Relative Clauses",
    level: "B1",
    explanation:
      "Relative clauses provide additional information about a noun in the main clause. They are introduced by a relative pronoun (der, die, das, etc.) that agrees in gender and number with the noun it refers to. The case of the relative pronoun depends on its function within the relative clause. The verb goes to the end of the relative clause.",
    rules: [
      "Nominative: der (masc), die (fem), das (neut), die (plural) -- when the relative pronoun is the subject",
      "Accusative: den (masc), die (fem), das (neut), die (plural) -- when the relative pronoun is the direct object",
      "Dative: dem (masc), der (fem), dem (neut), denen (plural) -- when the relative pronoun is the indirect object",
      "The verb goes to the END of the relative clause",
      "Relative clauses are always separated by commas",
    ],
    examples: [
      { german: "Der Mann, der dort steht, ist mein Lehrer.", english: "The man who is standing there is my teacher." },
      { german: "Das Buch, das ich gelesen habe, war spannend.", english: "The book that I read was exciting." },
      { german: "Die Frau, der ich geholfen habe, war dankbar.", english: "The woman whom I helped was grateful." },
    ],
    tip: "The relative pronoun looks almost identical to the definite article! The only differences are in the dative plural (denen instead of den) and the genitive forms (dessen/deren).",
  },
  {
    id: "b1-gram-003",
    title: "Subjunctive II (Konjunktiv II)",
    level: "B1",
    explanation:
      "The Konjunktiv II is used to express wishes, hypothetical situations, polite requests, and conditions that are unlikely or unreal. The most common forms are 'würde + infinitive' (would + verb), 'hätte' (would have), and 'wäre' (would be).",
    rules: [
      "würde + infinitive is the standard form for most verbs: Ich würde gern nach Japan reisen.",
      "hätte (would have): ich hätte, du hättest, er hätte, wir hätten, ihr hättet, sie hätten",
      "wäre (would be): ich wäre, du wärst, er wäre, wir wären, ihr wärt, sie wären",
      "Modal verbs use their own Konjunktiv II forms: könnte, müsste, sollte, dürfte",
      "Used in 'wenn' (if) clauses for unreal conditions: Wenn ich reich wäre, würde ich reisen.",
    ],
    examples: [
      { german: "Wenn ich mehr Zeit hätte, würde ich mehr lesen.", english: "If I had more time, I would read more." },
      { german: "Ich wäre gern in Berlin.", english: "I would like to be in Berlin." },
      { german: "Könnten Sie mir bitte helfen?", english: "Could you please help me?" },
    ],
    tip: "For polite requests, use 'könnten Sie' (could you) or 'würden Sie' (would you) instead of 'können Sie'. It sounds much more polite!",
  },
  {
    id: "b1-gram-004",
    title: "Passive Voice",
    level: "B1",
    explanation:
      "The passive voice (Passiv) is used when the focus is on the action or the object of the action, rather than who performs it. In German, the passive is formed with 'werden' + past participle. The agent can be introduced with 'von' + dative.",
    rules: [
      "Present passive: werden (conjugated) + past participle: Das Haus wird gebaut.",
      "Past passive (Präteritum): wurde + past participle: Das Haus wurde gebaut.",
      "Perfect passive: sein + past participle + worden: Das Haus ist gebaut worden.",
      "The agent (who does the action) uses 'von' + dative: Das Buch wird von dem Lehrer gelesen.",
      "The instrument/means uses 'durch' + accusative: Die Stadt wurde durch ein Erdbeben zerstört.",
    ],
    examples: [
      { german: "Das Fenster wird geöffnet.", english: "The window is being opened." },
      { german: "Der Brief wurde gestern geschrieben.", english: "The letter was written yesterday." },
      { german: "Das Auto ist repariert worden.", english: "The car has been repaired." },
    ],
    tip: "Don't confuse 'werden' in passive (Das Haus wird gebaut = The house is being built) with 'werden' as a future marker (Ich werde das Haus bauen = I will build the house).",
  },
  {
    id: "b1-gram-005",
    title: "Genitive Case",
    level: "B1",
    explanation:
      "The genitive case (Genitiv) expresses possession or belonging. It answers the question 'Wessen?' (Whose?). Masculine and neuter nouns add -s or -es in the genitive. The genitive is more common in written German; in spoken German, 'von' + dative is often used instead.",
    rules: [
      "Masculine: der → des, ein → eines (noun adds -s or -es: des Mannes, des Kindes)",
      "Feminine: die → der, eine → einer (no change to noun: der Frau)",
      "Neuter: das → des, ein → eines (noun adds -s or -es: des Buches)",
      "Plural: die → der (no article change to noun: der Kinder)",
      "Short nouns usually add -es (des Mannes), longer nouns add -s (des Lehrers)",
      "Genitive prepositions: während (during), wegen (because of), trotz (despite), statt/anstatt (instead of)",
    ],
    examples: [
      { german: "Das ist das Auto des Lehrers.", english: "That is the teacher's car." },
      { german: "Während des Sommers reisen wir.", english: "During the summer we travel." },
      { german: "Trotz des Regens gingen wir spazieren.", english: "Despite the rain we went for a walk." },
    ],
    tip: "In spoken German, many people say 'das Auto von dem Lehrer' instead of 'das Auto des Lehrers'. Both are correct, but the genitive sounds more formal and is expected in writing.",
  },
  {
    id: "b1-gram-006",
    title: "Reflexive Verbs",
    level: "B1",
    explanation:
      "Reflexive verbs are used with reflexive pronouns (sich) when the subject and the object of the verb are the same person. Some verbs are always reflexive in German (sich freuen, sich erinnern), while others can be used both reflexively and non-reflexively.",
    rules: [
      "Accusative reflexive pronouns: mich, dich, sich, uns, euch, sich",
      "Dative reflexive pronouns: mir, dir, sich, uns, euch, sich",
      "Use accusative when the reflexive pronoun is the only object: Ich wasche mich.",
      "Use dative when there is another accusative object: Ich wasche mir die Hände.",
      "Common reflexive verbs: sich freuen (auf/über), sich erinnern (an), sich interessieren (für), sich entschuldigen (bei/für)",
    ],
    examples: [
      { german: "Ich freue mich auf den Urlaub.", english: "I am looking forward to the vacation." },
      { german: "Er erinnert sich an seine Kindheit.", english: "He remembers his childhood." },
      { german: "Wir müssen uns beeilen.", english: "We must hurry." },
    ],
    tip: "When a reflexive verb is used with a modal verb, 'sich' still refers to the subject: Ich muss mich beeilen. (I must hurry.) The reflexive pronoun goes right after the conjugated verb.",
  },
  {
    id: "b1-gram-007",
    title: "Infinitive with zu",
    level: "B1",
    explanation:
      "The infinitive with 'zu' is used after many verbs, adjectives, and nouns in German. It works similarly to 'to + verb' in English. The 'zu' comes directly before the infinitive at the end of the clause. With separable verbs, 'zu' is inserted between the prefix and the verb.",
    rules: [
      "Basic pattern: Es ist wichtig, pünktlich zu kommen.",
      "With separable verbs, 'zu' goes between prefix and verb: Er versucht, früh aufzustehen.",
      "Common verbs followed by zu + infinitive: versuchen, beginnen, anfangen, aufhören, vergessen, hoffen, planen",
      "Common expressions: Es ist wichtig/schwer/leicht/möglich, ... zu ...",
      "No 'zu' after modal verbs (können, müssen, etc.), lassen, sehen, hören, gehen",
      "An infinitive clause with 'um ... zu' expresses purpose: Ich lerne Deutsch, um in Deutschland zu arbeiten.",
    ],
    examples: [
      { german: "Es ist wichtig, Deutsch zu lernen.", english: "It is important to learn German." },
      { german: "Ich versuche, jeden Tag zu üben.", english: "I try to practice every day." },
      { german: "Er ist nach Berlin gezogen, um dort zu studieren.", english: "He moved to Berlin in order to study there." },
    ],
    tip: "Remember: no 'zu' with modal verbs! 'Ich muss lernen' (no zu), but 'Ich versuche zu lernen' (with zu). Also watch for 'um ... zu' (in order to) and 'ohne ... zu' (without doing).",
  },
  {
    id: "b1-gram-008",
    title: "Indirect Speech",
    level: "B1",
    explanation:
      "Indirect speech (indirekte Rede) is used to report what someone else said. In everyday German, indirect speech is typically formed with 'dass' (that) + verb at the end, or by simply changing the word order. Formal written German uses Konjunktiv I, but at B1 level, the 'dass' construction is most important.",
    rules: [
      "Basic pattern: Er sagt, dass er müde ist. (He says that he is tired.)",
      "The verb goes to the END of the 'dass' clause",
      "Without 'dass', normal word order is kept: Er sagt, er ist müde.",
      "Pronouns and possessives shift: 'Ich bin müde' → Er sagt, dass er müde ist.",
      "Time references shift: 'heute' → an dem Tag, 'morgen' → am nächsten Tag",
      "Common reporting verbs: sagen, erzählen, berichten, meinen, behaupten, fragen (ob for yes/no questions)",
    ],
    examples: [
      { german: "Er sagt, dass er morgen kommt.", english: "He says that he is coming tomorrow." },
      { german: "Sie hat erzählt, dass sie in Berlin war.", english: "She told that she was in Berlin." },
      { german: "Er fragt, ob ich Zeit habe.", english: "He asks whether I have time." },
    ],
    tip: "For yes/no questions in indirect speech, use 'ob' (whether): 'Kommst du morgen?' → Er fragt, ob ich morgen komme. For W-questions, use the question word: 'Wo wohnst du?' → Er fragt, wo ich wohne.",
  },
];
