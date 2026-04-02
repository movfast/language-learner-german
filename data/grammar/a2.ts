import type { GrammarCard } from "@/lib/types";

export const a2Grammar: GrammarCard[] = [
  {
    id: "a2-gram-001",
    title: "Perfekt (Present Perfect)",
    level: "A2",
    explanation:
      "The Perfekt is the most common past tense in spoken German. It is formed with an auxiliary verb (haben or sein) in the present tense plus the past participle (Partizip II) of the main verb. Most verbs use 'haben', but verbs of movement or change of state use 'sein'.",
    rules: [
      "haben/sein (conjugated) + past participle at the end of the sentence",
      "Regular verbs form the past participle with ge- + stem + -t: machen → gemacht",
      "Irregular verbs often change the stem and end in -en: gehen → gegangen",
      "Verbs with inseparable prefixes (be-, er-, ver-, ent-, emp-, zer-, ge-, miss-) do NOT add ge-: besuchen → besucht",
      "Verbs ending in -ieren do NOT add ge-: studieren → studiert",
      "Use 'sein' with verbs of movement (gehen, fahren, fliegen) and change of state (werden, sterben)",
    ],
    examples: [
      { german: "Ich habe gestern Fußball gespielt.", english: "I played football yesterday." },
      { german: "Er ist nach Berlin gefahren.", english: "He went/drove to Berlin." },
      { german: "Wir haben den Film gesehen.", english: "We watched the film." },
    ],
    tip: "In everyday spoken German, the Perfekt is used much more often than the Präteritum (simple past). Think of it as the default past tense for conversation.",
  },
  {
    id: "a2-gram-002",
    title: "Separable Verbs",
    level: "A2",
    explanation:
      "Separable verbs (trennbare Verben) have a prefix that detaches from the verb and moves to the end of the sentence in the present tense and simple past. Common separable prefixes include: ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-.",
    rules: [
      "In the present tense, the prefix goes to the end: 'Ich stehe um 7 Uhr auf.'",
      "In the Perfekt, ge- is inserted between the prefix and the stem: aufgestanden, eingekauft",
      "In subordinate clauses, the verb stays together: 'Ich weiß, dass er um 7 Uhr aufsteht.'",
      "Common separable verbs: aufstehen, anfangen, einkaufen, aufmachen, zumachen, mitkommen, ausgehen, anrufen",
    ],
    examples: [
      { german: "Ich stehe jeden Tag um sieben Uhr auf.", english: "I get up at seven o'clock every day." },
      { german: "Wir fangen morgen mit dem Kurs an.", english: "We start the course tomorrow." },
      { german: "Sie hat im Supermarkt eingekauft.", english: "She went shopping at the supermarket." },
    ],
    tip: "If the prefix is stressed when you say the infinitive (AUFstehen, ANfangen), the verb is separable. If the main verb part is stressed (beSTEHen, verSTEHen), it is inseparable.",
  },
  {
    id: "a2-gram-003",
    title: "Accusative Case",
    level: "A2",
    explanation:
      "The accusative case (Akkusativ) is used for the direct object of a sentence -- the person or thing directly affected by the verb. Only masculine articles change in the accusative; feminine, neuter, and plural articles stay the same as in the nominative.",
    rules: [
      "Masculine: der → den, ein → einen, kein → keinen, mein → meinen",
      "Feminine: die → die, eine → eine (no change)",
      "Neuter: das → das, ein → ein (no change)",
      "Plural: die → die (no change)",
      "Personal pronouns in accusative: mich, dich, ihn, sie, es, uns, euch, sie/Sie",
    ],
    examples: [
      { german: "Ich sehe den Mann.", english: "I see the man." },
      { german: "Er kauft einen Apfel.", english: "He buys an apple." },
      { german: "Kannst du mich hören?", english: "Can you hear me?" },
    ],
    tip: "Only masculine changes! Ask 'Wen oder was?' (Whom or what?) to find the accusative object in a sentence.",
  },
  {
    id: "a2-gram-004",
    title: "Dative Case",
    level: "A2",
    explanation:
      "The dative case (Dativ) is used for the indirect object -- the person or thing that receives something or benefits from the action. All genders change their articles in the dative.",
    rules: [
      "Masculine: der → dem, ein → einem",
      "Feminine: die → der, eine → einer",
      "Neuter: das → dem, ein → einem",
      "Plural: die → den (+ noun often adds -n: den Kindern)",
      "Personal pronouns in dative: mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen",
      "Common dative verbs: helfen, danken, gefallen, gehören, antworten",
    ],
    examples: [
      { german: "Ich gebe dem Kind ein Geschenk.", english: "I give the child a gift." },
      { german: "Er hilft seiner Mutter.", english: "He helps his mother." },
      { german: "Das Buch gehört mir.", english: "The book belongs to me." },
    ],
    tip: "Ask 'Wem?' (To whom?) to find the dative object. Remember: some verbs always take the dative, like 'helfen' (to help) and 'gefallen' (to please).",
  },
  {
    id: "a2-gram-005",
    title: "Modal Verbs",
    level: "A2",
    explanation:
      "Modal verbs modify the meaning of the main verb. In German, the modal verb is conjugated and takes the second position, while the main verb goes to the end of the sentence in its infinitive form.",
    rules: [
      "können (can, to be able to): ich kann, du kannst, er kann, wir können",
      "müssen (must, to have to): ich muss, du musst, er muss, wir müssen",
      "wollen (to want to): ich will, du willst, er will, wir wollen",
      "sollen (should, to be supposed to): ich soll, du sollst, er soll, wir sollen",
      "dürfen (may, to be allowed to): ich darf, du darfst, er darf, wir dürfen",
      "möchten (would like to): ich möchte, du möchtest, er möchte, wir möchten",
      "The main verb always goes to the end in infinitive form",
    ],
    examples: [
      { german: "Ich kann gut schwimmen.", english: "I can swim well." },
      { german: "Du musst deine Hausaufgaben machen.", english: "You must do your homework." },
      { german: "Hier darf man nicht rauchen.", english: "You may not smoke here." },
    ],
    tip: "Modal verbs change their stem vowel in the singular forms (ich, du, er/sie/es) but keep the original vowel in the plural. 'Möchten' is technically the subjunctive of 'mögen' but is used as a polite 'would like to'.",
  },
  {
    id: "a2-gram-006",
    title: "Prepositions with Accusative",
    level: "A2",
    explanation:
      "Certain prepositions in German always require the accusative case. The most common ones can be remembered with the mnemonic 'FUDGO': für, um, durch, gegen, ohne.",
    rules: [
      "für (for): Das Geschenk ist für meinen Bruder.",
      "durch (through): Wir gehen durch den Park.",
      "gegen (against): Er ist gegen die Wand gelaufen.",
      "ohne (without): Ohne dich ist alles langweilig.",
      "um (around, at [time]): Wir laufen um den See.",
      "These prepositions ALWAYS take the accusative, regardless of the verb",
    ],
    examples: [
      { german: "Das ist ein Geschenk für meinen Vater.", english: "This is a gift for my father." },
      { german: "Er geht ohne seinen Freund.", english: "He goes without his friend." },
      { german: "Wir fahren durch die Stadt.", english: "We drive through the city." },
    ],
    tip: "Remember FUDGO: Für, Um, Durch, Gegen, Ohne. These always take accusative -- no exceptions!",
  },
  {
    id: "a2-gram-007",
    title: "Prepositions with Dative",
    level: "A2",
    explanation:
      "Certain prepositions in German always require the dative case. The most common ones are: aus, bei, mit, nach, seit, von, zu. These are sometimes remembered with the mnemonic 'Aus bei mit nach seit von zu -- Dativ, Dativ immerzu!'",
    rules: [
      "aus (from, out of): Sie kommt aus der Schweiz.",
      "bei (at, near, with): Er arbeitet bei Siemens.",
      "mit (with): Ich fahre mit dem Bus.",
      "nach (after, to [cities/countries]): Nach dem Essen gehen wir spazieren.",
      "seit (since, for [time]): Ich lerne seit einem Jahr Deutsch.",
      "von (from, of): Das Buch ist von meinem Lehrer.",
      "zu (to): Ich gehe zum Arzt. (zu + dem = zum)",
    ],
    examples: [
      { german: "Ich fahre mit dem Zug.", english: "I travel by train." },
      { german: "Sie wohnt seit drei Jahren in Berlin.", english: "She has been living in Berlin for three years." },
      { german: "Ich gehe zum Supermarkt.", english: "I am going to the supermarket." },
    ],
    tip: "Common contractions: bei + dem = beim, von + dem = vom, zu + dem = zum, zu + der = zur. Use these in everyday speech!",
  },
  {
    id: "a2-gram-008",
    title: "Coordinating Conjunctions",
    level: "A2",
    explanation:
      "Coordinating conjunctions connect two main clauses without changing the word order. The verb remains in the second position in each clause. The five main coordinating conjunctions in German are: und, aber, oder, denn, sondern.",
    rules: [
      "und (and): connects two similar ideas",
      "aber (but): shows contrast",
      "oder (or): presents alternatives",
      "denn (because): gives a reason (different from 'weil', which is subordinating)",
      "sondern (but rather): corrects a negative statement; used after 'nicht' or 'kein'",
      "Word order stays the same: Subject-Verb in both clauses",
    ],
    examples: [
      { german: "Ich lerne Deutsch und mein Bruder lernt Spanisch.", english: "I am learning German and my brother is learning Spanish." },
      { german: "Er ist müde, aber er arbeitet weiter.", english: "He is tired, but he keeps working." },
      { german: "Sie trinkt nicht Kaffee, sondern Tee.", english: "She doesn't drink coffee, but rather tea." },
    ],
    tip: "Don't confuse 'aber' and 'sondern'! Use 'sondern' only after a negative statement to introduce a correction: 'Nicht X, sondern Y.'",
  },
];
