import type { GrammarCard } from "@/lib/types";

export const a1Grammar: GrammarCard[] = [
  {
    id: "a1-gram-001",
    title: "Personal Pronouns",
    level: "A1",
    explanation:
      "German has personal pronouns for each grammatical person and number. Unlike English, German distinguishes between informal (du/ihr) and formal (Sie) address. The formal 'Sie' is always capitalized.",
    rules: [
      "ich (I), du (you, informal singular), er (he), sie (she), es (it)",
      "wir (we), ihr (you, informal plural), sie (they), Sie (you, formal)",
      "Use 'du' with friends, family, and children; use 'Sie' with strangers, elders, and in professional settings",
      "'sie' (lowercase) means 'she' or 'they'; 'Sie' (capitalized) means 'you' (formal)",
    ],
    examples: [
      { german: "Ich bin Student.", english: "I am a student." },
      { german: "Du bist nett.", english: "You are nice." },
      {
        german: "Sind Sie Herr Müller?",
        english: "Are you Mr. Müller? (formal)",
      },
    ],
    tip: "When in doubt, always use 'Sie' with adults you don't know well. It's better to be too formal than too casual!",
  },
  {
    id: "a1-gram-002",
    title: "Definite Articles (Nominative)",
    level: "A1",
    explanation:
      "German has three grammatical genders: masculine, feminine, and neuter. Each gender has its own definite article in the nominative case (the subject of a sentence). Unlike English, which only uses 'the', you must learn each noun with its article.",
    rules: [
      "'der' is used with masculine nouns (der Mann, der Tisch)",
      "'die' is used with feminine nouns (die Frau, die Lampe)",
      "'das' is used with neuter nouns (das Kind, das Buch)",
      "'die' is also used for all plural nouns, regardless of gender (die Männer, die Frauen, die Kinder)",
    ],
    examples: [
      { german: "Der Hund ist groß.", english: "The dog is big." },
      { german: "Die Katze schläft.", english: "The cat is sleeping." },
      { german: "Das Haus ist alt.", english: "The house is old." },
    ],
    tip: "Always learn a new noun together with its article (e.g. 'der Tisch', not just 'Tisch'). There are few reliable rules for guessing gender, so memorization is key.",
  },
  {
    id: "a1-gram-003",
    title: "Indefinite Articles",
    level: "A1",
    explanation:
      "Indefinite articles in German correspond to 'a' or 'an' in English. Like definite articles, they change depending on the gender of the noun. There is no plural indefinite article in German.",
    rules: [
      "'ein' is used with masculine nouns (ein Mann, ein Tisch)",
      "'eine' is used with feminine nouns (eine Frau, eine Lampe)",
      "'ein' is also used with neuter nouns (ein Kind, ein Buch)",
      "There is no plural indefinite article; just use the noun without an article (Bücher = books / some books)",
    ],
    examples: [
      { german: "Das ist ein Apfel.", english: "That is an apple." },
      { german: "Ich habe eine Schwester.", english: "I have a sister." },
      { german: "Er liest ein Buch.", english: "He is reading a book." },
    ],
    tip: "Notice that 'ein' is used for both masculine and neuter nouns in the nominative case. Context and the noun itself will tell you which gender it is.",
  },
  {
    id: "a1-gram-004",
    title: "Present Tense Regular Verbs",
    level: "A1",
    explanation:
      "To conjugate regular verbs in the present tense, remove the '-en' ending from the infinitive to get the stem, then add the appropriate personal ending. Most German verbs follow this pattern.",
    rules: [
      "ich -e (ich mache), du -st (du machst), er/sie/es -t (er macht)",
      "wir -en (wir machen), ihr -t (ihr macht), sie/Sie -en (sie machen)",
      "If the stem ends in -t or -d, add an extra 'e' before -st and -t (du arbeitest, er arbeitet)",
      "If the stem ends in -s, -ß, -z, the 'du' form only adds -t instead of -st (du tanzt)",
    ],
    examples: [
      { german: "Ich lerne Deutsch.", english: "I am learning German." },
      { german: "Er macht seine Hausaufgaben.", english: "He does his homework." },
      { german: "Wir spielen Fußball.", english: "We play football." },
    ],
    tip: "The 'wir' (we) and 'sie/Sie' (they/you formal) forms always look the same as the infinitive. That makes two forms you get for free!",
  },
  {
    id: "a1-gram-005",
    title: "Word Order in Statements",
    level: "A1",
    explanation:
      "In German declarative sentences, the conjugated verb must always be in the second position. The subject usually comes first, but other elements can take the first position, pushing the subject after the verb.",
    rules: [
      "The conjugated verb is always in the second position (V2 rule)",
      "The most common order is Subject-Verb-Object: 'Ich trinke Kaffee.'",
      "Time or place expressions can come first, but the verb stays second: 'Morgen gehe ich ins Kino.'",
      "When a non-subject element is first, the subject moves directly after the verb (inversion)",
    ],
    examples: [
      { german: "Ich kaufe einen Apfel.", english: "I buy an apple." },
      {
        german: "Heute lerne ich Deutsch.",
        english: "Today I am learning German.",
      },
      {
        german: "Am Montag arbeitet sie.",
        english: "On Monday she works.",
      },
    ],
    tip: "Think of position two as a 'reserved seat' for the verb. No matter what comes first in the sentence, the verb always sits in the second spot.",
  },
  {
    id: "a1-gram-006",
    title: "Word Order in Questions",
    level: "A1",
    explanation:
      "German has two types of questions: yes/no questions (where the verb comes first) and W-questions (starting with a question word like wer, was, wo, etc., with the verb in second position).",
    rules: [
      "Yes/no questions start with the conjugated verb: 'Sprichst du Deutsch?'",
      "W-questions start with a question word, then the verb: 'Wo wohnst du?'",
      "Common W-words: wer (who), was (what), wo (where), wann (when), warum (why), wie (how)",
      "In both question types, the verb is either in first or second position, never at the end",
    ],
    examples: [
      { german: "Hast du Zeit?", english: "Do you have time?" },
      { german: "Wo ist der Bahnhof?", english: "Where is the train station?" },
      { german: "Wie heißt du?", english: "What is your name?" },
    ],
    tip: "English uses 'do/does' to form questions (Do you speak German?), but German never does this. Just move the verb to the front!",
  },
  {
    id: "a1-gram-007",
    title: "Negation",
    level: "A1",
    explanation:
      "German uses two main words for negation: 'nicht' (not) and 'kein/keine' (no, not a). The choice depends on what you are negating.",
    rules: [
      "Use 'kein/keine' to negate nouns with indefinite articles or no article: 'Ich habe keinen Hund.'",
      "Use 'nicht' to negate verbs, adjectives, adverbs, and nouns with definite articles: 'Ich schlafe nicht.'",
      "'kein' declines like 'ein': kein (masc/neut), keine (fem/plural)",
      "'nicht' usually goes at the end of the sentence or before the element it negates",
    ],
    examples: [
      { german: "Das ist kein Problem.", english: "That is not a problem." },
      { german: "Ich verstehe nicht.", english: "I don't understand." },
      {
        german: "Sie trinkt keinen Kaffee.",
        english: "She doesn't drink coffee.",
      },
    ],
    tip: "A quick rule of thumb: if you could say 'not a ...' or 'no ...' in English, use 'kein'. If you would just say 'not', use 'nicht'.",
  },
  {
    id: "a1-gram-008",
    title: "Sein and Haben",
    level: "A1",
    explanation:
      "'Sein' (to be) and 'haben' (to have) are the two most important verbs in German. Both are irregular and must be memorized. They are also used as auxiliary verbs to form the past tense.",
    rules: [
      "sein: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind",
      "haben: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben",
      "'sein' is used to describe states of being, identity, and origin: 'Ich bin müde.' (I am tired.)",
      "'haben' is used for possession and many expressions: 'Ich habe Hunger.' (I am hungry, lit. I have hunger.)",
    ],
    examples: [
      { german: "Ich bin aus Deutschland.", english: "I am from Germany." },
      { german: "Wir haben zwei Kinder.", english: "We have two children." },
      { german: "Bist du müde?", english: "Are you tired?" },
    ],
    tip: "German says 'Ich habe Hunger/Durst' (I have hunger/thirst) where English says 'I am hungry/thirsty'. Watch out for these haben-expressions!",
  },
];
