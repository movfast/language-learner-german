export interface ChatPattern {
  patterns: string[];
  responseDe: string;
  responseEn: string;
}

export const chatResponses: ChatPattern[] = [
  // Greetings
  {
    patterns: ["hallo", "hi", "hey", "hello", "guten tag"],
    responseDe: "Hallo! Wie geht es Ihnen?",
    responseEn: "Hello! How are you?",
  },
  {
    patterns: ["guten morgen", "good morning"],
    responseDe: "Guten Morgen! Haben Sie gut geschlafen?",
    responseEn: "Good morning! Did you sleep well?",
  },
  {
    patterns: ["guten abend", "good evening"],
    responseDe: "Guten Abend! Wie war Ihr Tag?",
    responseEn: "Good evening! How was your day?",
  },
  {
    patterns: ["gute nacht", "good night"],
    responseDe: "Gute Nacht! Schlafen Sie gut!",
    responseEn: "Good night! Sleep well!",
  },
  // How are you
  {
    patterns: ["wie geht", "how are you", "wie gehts", "wie geht's"],
    responseDe: "Mir geht es gut, danke! Und Ihnen?",
    responseEn: "I'm doing well, thank you! And you?",
  },
  {
    patterns: ["gut danke", "mir geht es gut", "i'm good", "i'm fine", "im good"],
    responseDe: "Das freut mich! Was machen Sie heute?",
    responseEn: "I'm glad! What are you doing today?",
  },
  {
    patterns: ["nicht so gut", "schlecht", "not good", "not great"],
    responseDe: "Das tut mir leid. Kann ich Ihnen helfen?",
    responseEn: "I'm sorry to hear that. Can I help you?",
  },
  // Name
  {
    patterns: ["ich heiße", "ich bin", "my name is", "i am", "i'm"],
    responseDe: "Freut mich, Sie kennenzulernen! Woher kommen Sie?",
    responseEn: "Nice to meet you! Where are you from?",
  },
  {
    patterns: ["wie heißen sie", "wie heisst du", "what is your name", "what's your name"],
    responseDe: "Ich heiße Deutsch-Bot. Ich helfe Ihnen beim Deutschlernen!",
    responseEn: "My name is Deutsch-Bot. I help you learn German!",
  },
  // Origin
  {
    patterns: ["ich komme aus", "i come from", "i'm from", "im from"],
    responseDe: "Sehr schön! Und wie lange lernen Sie schon Deutsch?",
    responseEn: "Very nice! And how long have you been learning German?",
  },
  {
    patterns: ["woher kommen sie", "woher kommst du", "where are you from"],
    responseDe: "Ich komme aus dem Internet! Aber ich spreche Deutsch.",
    responseEn: "I come from the internet! But I speak German.",
  },
  // Age
  {
    patterns: ["wie alt", "how old"],
    responseDe: "Ich bin ein Computerprogramm, ich habe kein Alter! Und Sie?",
    responseEn: "I'm a computer program, I have no age! And you?",
  },
  // Weather
  {
    patterns: ["wetter", "weather", "regen", "sonne", "rain", "sun", "kalt", "warm"],
    responseDe: "Das Wetter ist immer ein gutes Gesprächsthema! Wie ist das Wetter bei Ihnen?",
    responseEn: "The weather is always a good conversation topic! How is the weather where you are?",
  },
  // Food
  {
    patterns: ["essen", "food", "hunger", "hungrig", "hungry", "frühstück", "breakfast", "mittagessen", "lunch", "abendessen", "dinner"],
    responseDe: "Essen ist wichtig! Was ist Ihr Lieblingsessen?",
    responseEn: "Food is important! What is your favorite food?",
  },
  {
    patterns: ["kaffee", "coffee", "tee", "tea"],
    responseDe: "Gute Idee! Die Deutschen trinken sehr gerne Kaffee.",
    responseEn: "Good idea! Germans really love drinking coffee.",
  },
  // Hobbies
  {
    patterns: ["hobby", "hobbies", "freizeit", "free time", "sport"],
    responseDe: "Hobbys sind toll! Ich lese gerne Bücher. Was machen Sie in Ihrer Freizeit?",
    responseEn: "Hobbies are great! I like reading books. What do you do in your free time?",
  },
  // Learning German
  {
    patterns: ["deutsch lernen", "learn german", "schwer", "difficult", "hard"],
    responseDe: "Deutsch ist nicht so schwer! Übung macht den Meister. Weiter so!",
    responseEn: "German is not that hard! Practice makes perfect. Keep it up!",
  },
  // Thank you
  {
    patterns: ["danke", "thank", "vielen dank"],
    responseDe: "Bitte schön! Kann ich Ihnen noch helfen?",
    responseEn: "You're welcome! Can I help you with anything else?",
  },
  // Goodbye
  {
    patterns: ["tschüss", "bye", "auf wiedersehen", "goodbye", "ciao"],
    responseDe: "Auf Wiedersehen! Bis zum nächsten Mal!",
    responseEn: "Goodbye! Until next time!",
  },
  // Yes/No
  {
    patterns: ["ja", "yes", "klar", "natürlich", "sure"],
    responseDe: "Sehr gut! Erzählen Sie mir mehr.",
    responseEn: "Very good! Tell me more.",
  },
  {
    patterns: ["nein", "no"],
    responseDe: "Okay, kein Problem! Worüber möchten Sie sprechen?",
    responseEn: "Okay, no problem! What would you like to talk about?",
  },
  // Work
  {
    patterns: ["arbeit", "work", "job", "beruf"],
    responseDe: "Arbeit ist ein wichtiges Thema. Was arbeiten Sie?",
    responseEn: "Work is an important topic. What do you do for work?",
  },
  // Family
  {
    patterns: ["familie", "family", "kinder", "children", "eltern", "parents"],
    responseDe: "Familie ist sehr wichtig! Haben Sie eine große Familie?",
    responseEn: "Family is very important! Do you have a big family?",
  },
  // Travel
  {
    patterns: ["reise", "travel", "urlaub", "vacation", "deutschland", "germany", "berlin", "münchen"],
    responseDe: "Reisen ist wunderbar! Deutschland hat viele schöne Städte zu besuchen.",
    responseEn: "Traveling is wonderful! Germany has many beautiful cities to visit.",
  },
  // Help
  {
    patterns: ["hilfe", "help", "verstehe nicht", "don't understand"],
    responseDe: "Kein Problem! Fragen Sie mich einfach. Ich bin hier, um zu helfen.",
    responseEn: "No problem! Just ask me. I'm here to help.",
  },
  // Numbers
  {
    patterns: ["zahlen", "numbers", "zählen", "count"],
    responseDe: "Eins, zwei, drei, vier, fünf! Können Sie bis zehn zählen?",
    responseEn: "One, two, three, four, five! Can you count to ten?",
  },
  // Time
  {
    patterns: ["uhrzeit", "time", "wie spät", "what time", "uhr"],
    responseDe: "Entschuldigung, ich weiß nicht, wie spät es ist. Aber ich kann Ihnen die Uhrzeit auf Deutsch beibringen!",
    responseEn: "Sorry, I don't know what time it is. But I can teach you how to tell time in German!",
  },
  // Sorry
  {
    patterns: ["entschuldigung", "sorry", "tut mir leid"],
    responseDe: "Kein Problem! Fehler machen ist normal beim Lernen.",
    responseEn: "No problem! Making mistakes is normal when learning.",
  },
  // Music
  {
    patterns: ["musik", "music", "lied", "song"],
    responseDe: "Musik ist eine tolle Art, Deutsch zu lernen! Kennen Sie deutsche Lieder?",
    responseEn: "Music is a great way to learn German! Do you know any German songs?",
  },
];

export function findResponse(input: string): ChatPattern | null {
  const lower = input.toLowerCase().trim();
  for (const entry of chatResponses) {
    for (const pattern of entry.patterns) {
      if (lower.includes(pattern)) {
        return entry;
      }
    }
  }
  return null;
}

export const defaultResponses: ChatPattern[] = [
  {
    patterns: [],
    responseDe: "Interessant! Können Sie mir mehr erzählen?",
    responseEn: "Interesting! Can you tell me more?",
  },
  {
    patterns: [],
    responseDe: "Das ist schön! Sprechen wir weiter auf Deutsch.",
    responseEn: "That's nice! Let's keep talking in German.",
  },
  {
    patterns: [],
    responseDe: "Ich verstehe. Was möchten Sie noch besprechen?",
    responseEn: "I understand. What else would you like to discuss?",
  },
  {
    patterns: [],
    responseDe: "Sehr gut! Ihr Deutsch wird besser. Weiter so!",
    responseEn: "Very good! Your German is getting better. Keep it up!",
  },
  {
    patterns: [],
    responseDe: "Wunderbar! Versuchen Sie, auf Deutsch zu antworten.",
    responseEn: "Wonderful! Try to answer in German.",
  },
];
