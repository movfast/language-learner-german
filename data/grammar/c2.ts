import type { GrammarCard } from "@/lib/types";

export const c2Grammar: GrammarCard[] = [
  {
    id: "c2-gram-001",
    title: "Archaic Subjunctive Forms",
    level: "C2",
    explanation:
      "While modern spoken German often replaces Konjunktiv II of strong verbs with 'würde + infinitive', the original synthetic forms are still used in literary, formal, and journalistic German. Knowing these forms is essential for understanding and producing high-register texts.",
    rules: [
      "Strong verbs form Konjunktiv II from the Präteritum stem with Umlaut where possible: kam → käme, gab → gäbe, starb → stürbe",
      "Common literary forms: hülfe (from helfen), böte (from bieten), verdürbe (from verderben), stünde (from stehen)",
      "These forms are always correct and often preferred in writing, even when 'würde' is common in speech",
      "Some forms are archaic even in writing: flöge (from fliegen), fröre (from frieren) — these are increasingly replaced by 'würde'",
    ],
    examples: [
      { german: "Wenn er käme, könnten wir beginnen.", english: "If he came, we could begin." },
      { german: "Es wäre besser, wenn sie es uns gäbe.", english: "It would be better if she gave it to us." },
      { german: "Wenn die Tradition ausstürbe, wäre ein großer Verlust zu beklagen.", english: "If the tradition died out, a great loss would have to be mourned." },
    ],
    tip: "Native speakers increasingly use 'würde + infinitive' for many of these forms in speech. However, for writing at the C2 level, using the synthetic Konjunktiv II forms demonstrates mastery and is expected in formal contexts.",
  },
  {
    id: "c2-gram-002",
    title: "Literary Tenses",
    level: "C2",
    explanation:
      "German has tenses that are more common in literary and formal contexts. The Plusquamperfekt (past perfect) is used in narratives to indicate events prior to the main narrative past. Futur II (future perfect) expresses completed actions in the future or, more commonly, assumptions about the past.",
    rules: [
      "Plusquamperfekt: hatte/war + Partizip II: 'Er hatte den Brief geschrieben, bevor sie ankam.'",
      "Futur II: werden + Partizip II + haben/sein: 'Er wird es wohl vergessen haben.' (He will probably have forgotten it.)",
      "Futur II often expresses probability about the past: 'Sie wird schon angekommen sein.' (She has probably already arrived.)",
      "In literary prose, the Präteritum is the default narrative tense, with Plusquamperfekt for flashbacks",
    ],
    examples: [
      { german: "Nachdem er das Manuskript vollendet hatte, legte er den Stift nieder.", english: "After he had completed the manuscript, he put down the pen." },
      { german: "Bis morgen werden wir die Arbeit abgeschlossen haben.", english: "By tomorrow we will have finished the work." },
      { german: "Er wird es wohl nicht anders gemeint haben.", english: "He probably didn't mean it any other way." },
    ],
    tip: "Futur II for assumptions about the past ('Er wird es vergessen haben') is a hallmark of sophisticated German. It is more elegant than saying 'Er hat es wahrscheinlich vergessen' and is common in academic and literary prose.",
  },
  {
    id: "c2-gram-003",
    title: "Stylistic Inversion",
    level: "C2",
    explanation:
      "German allows certain elements to be fronted for dramatic or emphatic effect, creating inversions that change the information structure of the sentence. These patterns are especially common in literary and journalistic writing.",
    rules: [
      "'Kaum ... (da/als)': 'Kaum hatte er das Haus verlassen, da begann es zu regnen.' (Scarcely had he left the house when it began to rain.)",
      "'Nicht nur ... sondern auch' with inversion: 'Nicht nur war er intelligent, sondern auch äußerst fleißig.'",
      "'Selten/Nie/Nirgends' fronted: 'Selten hat man eine solche Leistung gesehen.' (Rarely has one seen such a performance.)",
      "Conditional without 'wenn': 'Hätte er aufgepasst, wäre der Unfall nicht passiert.' (Had he paid attention, the accident would not have happened.)",
    ],
    examples: [
      { german: "Kaum hatte er zu sprechen begonnen, da wurde er unterbrochen.", english: "Hardly had he begun to speak when he was interrupted." },
      { german: "Nicht nur hat sie den Preis gewonnen, sie hat auch eine Rede gehalten.", english: "Not only did she win the prize, she also gave a speech." },
      { german: "Nie zuvor hatte die Stadt eine solche Krise erlebt.", english: "Never before had the city experienced such a crisis." },
    ],
    tip: "Stylistic inversion creates tension and emphasis. Use 'Kaum ... da' to describe events that follow each other in rapid succession. These constructions sound literary — use them in essays and formal writing, not in casual conversation.",
  },
  {
    id: "c2-gram-004",
    title: "Register and Formality",
    level: "C2",
    explanation:
      "At the C2 level, you must navigate seamlessly between different registers: academic, bureaucratic, literary, journalistic, colloquial, and dialectal. Each register has distinct vocabulary, syntax, and stylistic conventions.",
    rules: [
      "Academic: nominal style, passive voice, Konjunktiv I, impersonal constructions ('Es ist festzustellen, dass...')",
      "Colloquial: contractions ('n Bier' for 'ein Bier'), particles (halt, eben, ja), Perfekt instead of Präteritum",
      "Literary: Präteritum as narrative tense, Konjunktiv II synthetic forms, complex sentence structures, stylistic inversion",
      "Bureaucratic (Amtsdeutsch): heavily nominal, long compound words, passive, formulaic expressions ('hiermit wird bestätigt, dass...')",
    ],
    examples: [
      { german: "Es sei darauf hingewiesen, dass die Ergebnisse vorläufiger Natur sind. (academic)", english: "It should be pointed out that the results are of a preliminary nature." },
      { german: "Ich hab das irgendwie nicht so richtig mitgekriegt, ehrlich gesagt. (colloquial)", english: "I somehow didn't really get that, to be honest." },
      { german: "Kaum hatte sich der Nebel gelichtet, da erblickte er die Umrisse der Stadt. (literary)", english: "Scarcely had the fog lifted when he glimpsed the outlines of the city." },
    ],
    tip: "True C2 mastery means being able to switch registers fluidly. Read widely across genres — newspapers, academic papers, novels, and informal blogs — and pay attention to how the same idea is expressed differently in each context.",
  },
  {
    id: "c2-gram-005",
    title: "Idiomatic Subjunctive",
    level: "C2",
    explanation:
      "German has several fixed idiomatic expressions that use the subjunctive mood. These are set phrases where the subjunctive has become lexicalized and is used regardless of whether the speaker is expressing doubt, politeness, or concession.",
    rules: [
      "'Es sei denn' (unless): 'Ich komme, es sei denn, es regnet.' — always uses Konjunktiv I 'sei'",
      "'Wie dem auch sei' (be that as it may): a concessive formula used to dismiss a point and move on",
      "'Koste es, was es wolle' (cost what it may / at any cost): 'Wir werden das Ziel erreichen, koste es, was es wolle.'",
      "'Möge ...' (may ...): optative subjunctive for wishes: 'Möge er in Frieden ruhen.' (May he rest in peace.)",
    ],
    examples: [
      { german: "Ich werde pünktlich sein, es sei denn, der Zug hat Verspätung.", english: "I will be on time, unless the train is delayed." },
      { german: "Wie dem auch sei, wir müssen nun eine Entscheidung treffen.", english: "Be that as it may, we must now make a decision." },
      { german: "Möge die Zukunft uns Recht geben.", english: "May the future prove us right." },
    ],
    tip: "These idiomatic subjunctive expressions are fixed — do not try to conjugate them differently. 'Es sei denn' always uses 'sei', even in informal speech. Learning these as chunks will make your German sound both natural and sophisticated.",
  },
];
