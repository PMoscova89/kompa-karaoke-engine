import type { TimedLyricLine } from "../types/karaoke.js";

const EXACT_LINE_TRANSLATIONS: Record<string, string> = {
  "M'pa konn kote l'soti": "I don't know where it comes from",
  "Se we'm'we l'ap pase devan m'": "I see her passing in front of me",
  "Depi le sa m'krezi": "Since then I have been going crazy",
  "Flanm lanmou limen andedan m'": "The flame of love burns inside me",
  "M'telman sezi m'di wow": "I was so surprised I said wow",
  "M'pa janm we": "I have never seen",
  "Yon fanm byen kanpe konsa": "A woman stand like this",
  "M'telman sezi m'di wow wow wow": "I was so surprised I said wow wow wow",
  "Sanble l'gou tankou chokola": "She seems sweet like chocolate",
  "Choko choko la la": "Choco choco la la",
  "M'pral'manje yon chokola": "I'm going to eat a chocolate",
  "S'il te plait cheri": "Please, darling",
  "S'il te plait doudou": "Please, sweetheart",
  "Ti chokola ki bon nan dyol": "Little chocolate that tastes good in the mouth",
  "Ti chokola ki bon nan dyol ou": "Little chocolate that tastes good in your mouth",
  "Cho-cho ko-ko la-la": "Cho-cho ko-ko la-la",
  "Gade jan l'bon": "Look how good she is",
  "Gade jan l'dous": "Look how sweet she is",
  "Bel fanm chokola mwen": "My beautiful chocolate woman",
  "Fok ou la": "You have to be there",
  "Pou mwen fok ou la cheri": "For me, you have to be there, darling",
  "Ou fe m'krezi": "You make me crazy",
  "Ou fe tet mwen pati": "You made me lose my mind",
  "Le m'gade ou ke' mwen sote": "When I look at you, my heart jumps",
  "Jan ou kanpe se gwo kose": "The way you stand is a big deal",
  "Jan ou mache se tet chaje": "The way you walk is overwhelming",
  "Anverite ou fe tet mwen vire": "Truly, you make my head spin",
  "Pou m'kenbe ou dekachte ou": "To keep you and uncover you",
  "Pou m'manje ou baby": "To eat you, baby",
  "Le maten m' ta dejene ou": "In the morning I would have you for breakfast",
  "Le midi mwen ta dine ou": "At noon I would have you for dinner",
  "Leswa cheri m'ta soupe ou": "At night, darling, I would have you for supper",
  "Anverite m'pap janm bouke manje ou": "Truly, I would never get tired of eating you",
  "Ou bon ou bon ou bon ou bon": "You are good, you are good, you are good, you are good",
  "Ala ou dous": "How sweet you are",

  "Se pa pou dat, cheri, anh-anh": "Not for dates, darling, anh-anh",
  "Se pa pou dat, anh-anh, anh": "Not for dates, anh-anh, anh",
  "Depi mwen tou piti": "Since I was very young",
  "Se ou menm kè mwen te chwazi": "You are the one my heart chose",
  "Se ou menm kè m te chwazi": "You are the one my heart chose",
  "Ou s on bèl melodi": "You are a beautiful melody",
  "Ki fè m santi m nan paradi": "You make me feel like I am in paradise",
  "Tanpri, tanpri, wete mwen nan fredi": "Please, please, take me out of the cold",
  "Tanpri, fè m kado on ti souri": "Please, give me the gift of a little smile",
  "M ape chante pou ou": "I am singing for you",
  "M ape reve de ou": "I am dreaming of you",
  "Tankou yon sentespri": "Like a holy spirit",
  "Ou anvayi zantray mwen, cheri": "You invade my insides, darling",
  "Tanpri, tanpri, wete mwen nan lari, oh": "Please, please, take me off the street, oh",
  "Tanpri, vin ban mwen lavi": "Please, come give me life",
  "Jodi a mwen fin gran": "Today I am fully grown",
  "Poutan m damou menm jan": "Yet I am still just as much in love",
  "M pa ka ba ou lajan": "I can't give you money",
  "Men m g on bèl santiman": "But I have beautiful feelings",
  "Ki klere kon dyaman": "That shine like diamonds",
  "Men pa kite m fè sèman": "But don't make me swear",
  "Ou mèt kwè m sensèman": "You can believe me sincerely",
  "Lanmou sa la lontan": "This love has been here a long time",
  "Kijan pou m mande w?": "How can I ask you?",
  "Kijan pou m priye w?": "How can I pray to you?",
  "M ape ret tann": "I am waiting",
  "Depi dat mwen la m ap m ape ret tann": "Since my day came, I have been waiting",
  "Vin wete m anba lapli": "Come take me out of the rain",
  "Wete m anba lapli": "Take me out of the rain",
  "M ape ret tann jounen": "I am waiting for the day",
  "Jounen w ava ban m men": "The day you will give me your hand",
  "Pou mwen mennen w ale": "Let me take you away",
  "On ti kote byen lwen": "Somewhere far away",
  "Pou lanmou nou donnen": "For the love we give",
  "Kon bèl flè nan seren": "Like a beautiful flower in the clear",
  "Ki refize fèmen, ki refize fennen": "That refuses to close, that refuses to fade",
  "M ape ret tann ou": "I am waiting for you",
  "M ape ret tann ou, cheri mwen": "I am waiting for you, my dear",
  "M ape ret tann ou, doudou mwen": "I am waiting for you, my darling",
  "M ape ret tann ou, doudou": "I am waiting for you, sweetheart",
  "M ape ret tann ou chak jou": "I am waiting for you every day",
  "Se pa pou dat, cheri": "Not for dates, darling",
  "Se pa pou dat": "Not for dates",

  "Ban mwen 'on ti moman": "Give me a moment",
  "'On ti moman souple": "Just a moment, please",
  "Fòk mwen konn kouman w ye": "I need to know how you are",
  "Fòk mwen konn kote w ye": "I need to know where you are",
  "Mwen konnen mwen koupab": "I know I am guilty",
  "M konnen m enpadonab": "I know I am unforgivable",
  "Cheri mwen dezole": "My darling, I am sorry",
  "Pa kite m darling": "Don't leave me, darling",
  "M santi m an dapaman": "I feel lost",
  "Depi lè n separe": "Since we separated",
  "Doulè mare fyèl mwen": "Pain twists my insides",
  "M nan lapenn tout lasent jounen": "I am in sorrow all day long",
  "San ou nou pa sosyab": "Without you I am not sociable",
  "Mwen vin entolerab": "I have become intolerable",
  "Kè m pran nan 'on chimen jennen": "My heart is caught on a troubled path",
  "M reyalize se ou m renmen": "I realize it is you I love",
  "Ban m yon dènye chans pou n pale": "Give me one last chance for us to talk",
  "Pou jan m konnen m renmen w": "Because I know I love you",
  "Pou jan m konnen m damou w": "Because I know I am in love with you",
  "Èske w vle m met ajenou?": "Do you want me to kneel?",
  "Pasa kite m la": "Don't leave me here",
  "Cheri pa lage m": "Darling, don't let me go",
  "Doudou, pa kite m": "Baby, don't leave me",
  "Doudou, pa kite mwen": "Baby, don't leave me",
  "Kwè mwen, m dezole": "Believe me, I am sorry",
  "Oh se verite!": "Oh, it is true!",
  "Avè w m vle rete": "With you I want to stay",
  "Pou letènite": "For eternity",
};

const PHRASE_TRANSLATIONS: Record<string, string> = {
  "M'pa konn": "I don't know",
  "Depi le sa": "Since then",
  "Depi mwen tou piti": "Since I was very young",
  "Flanm lanmou": "The flame of love",
  "M'pa janm we": "I have never seen",
  "fok ou la": "you have to be there",
  "Ou fe m'krezi": "You make me crazy",
  "M ape chante pou ou": "I am singing for you",
  "M ape reve de ou": "I am dreaming of you",
  "M ape ret tann": "I am waiting",
  "M ape ret tann ou": "I am waiting for you",
  "Tanpri": "Please",
  "cheri": "darling",
  "doudou": "sweetheart",
  "lanmou": "love",
  "lavi": "life",
  "lajan": "money",
  "souri": "smile",
  "ajenou": "kneel",
  "lapli": "rain",
  "dous": "sweet",
  "bon": "good",
  "manje": "eat",
  "chokola": "chocolate",
  "Mwen konnen": "I know",
  "m dezole": "I am sorry",
  "Pa kite m": "Don't leave me",
  "pa lage m": "don't let me go",
  "m renmen w": "I love you",
  "m damou": "I am in love",
  "kè mwen": "my heart",
  "kè m": "my heart",
  "mwen vire": "spin me around",
  "mete ajenou": "kneel",
  "anba lapli": "under the rain",
  "byen lwen": "far away",
  "pou letènite": "forever",
  "se verite": "it is true",
};

const TERM_TRANSLATIONS: Record<string, string> = {
  "cheri": "darling",
  "doudou": "sweetheart",
  "manmi": "mommy",
  "lanmou": "love",
  "lavi": "life",
  "lajan": "money",
  "souri": "smile",
  "chokola": "chocolate",
  "lapli": "rain",
  "bon": "good",
  "dous": "sweet",
  "kè": "heart",
};

function normalizeLookupKey(text: string): string {
  return text
    .normalize("NFC")
    .replace(/\s+/g, " ")
    .trim();
}

function looksMostlyEnglish(text: string): boolean {
  const normalized = text.toLowerCase();

  const englishSignals = [
    "if ",
    "take ",
    "look ",
    "around",
    "tell me",
    "down",
    "play",
    "swing my way",
    "i'll ",
    "i will ",
    "make love",
    "let me",
    "show you",
    "everyday",
    "please baby",
    "sorry baby",
    "anything you say",
    "you can't leave me",
  ];

  return englishSignals.some((signal) => normalized.includes(signal));
}

function findExactLineTranslation(text: string): string | undefined {
  const lookupKey = normalizeLookupKey(text);
  return EXACT_LINE_TRANSLATIONS[lookupKey];
}

function findPhraseTranslation(text: string): string | undefined {
  const normalizedText = normalizeLookupKey(text);

  const phraseEntries = Object.entries(PHRASE_TRANSLATIONS).sort(
    ([leftPhrase], [rightPhrase]) => rightPhrase.length - leftPhrase.length,
  );

  for (const [phrase, translation] of phraseEntries) {
    const normalizedPhrase = normalizeLookupKey(phrase);

    if (normalizedText === normalizedPhrase) {
      return translation;
    }

    if (normalizedText.includes(normalizedPhrase)) {
      return translation;
    }
  }

  return undefined;
}

function buildTermHint(text: string): string | undefined {
  const normalizedText = normalizeLookupKey(text).toLowerCase();

  const matchedTerms = Object.entries(TERM_TRANSLATIONS)
    .filter(([term]) => normalizedText.includes(term.toLowerCase()))
    .map(([, translation]) => translation);

  if (matchedTerms.length === 0) {
    return undefined;
  }

  const uniqueTerms = [...new Set(matchedTerms)];
  return `[Term hints: ${uniqueTerms.join(", ")}]`;
}

function translateLine(line: TimedLyricLine): TimedLyricLine {
  if (line.english) {
    return line;
  }

  if (looksMostlyEnglish(line.kreyol)) {
    return {
      ...line,
      english: line.kreyol,
    };
  }

  const exactLineTranslation = findExactLineTranslation(line.kreyol);

  if (exactLineTranslation) {
    return {
      ...line,
      english: exactLineTranslation,
    };
  }

  const phraseTranslation = findPhraseTranslation(line.kreyol);

  if (phraseTranslation) {
    return {
      ...line,
      english: phraseTranslation,
    };
  }

  const termHint = buildTermHint(line.kreyol);

  if (termHint) {
    return {
      ...line,
      english: termHint,
    };
  }

  return {
    ...line,
    english: "[English pending]",
  };
}

export async function translateTimedLyrics(
  lines: TimedLyricLine[],
): Promise<TimedLyricLine[]> {
  return lines.map(translateLine);
}