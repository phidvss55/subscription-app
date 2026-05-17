import { LanguageCode, Lesson } from "@/types/learning";

export const lessons: Lesson[] = [
  {
    id: "es-greetings",
    unitId: "es-basics",
    languageCode: "es",
    order: 1,
    title: "Hello in Spanish",
    description: "Practice your first greeting words and polite responses.",
    difficulty: "beginner",
    estimatedMinutes: 6,
    xpReward: 10,
    goals: [
      { id: "es-g1", text: "Say hello and goodbye in Spanish." },
      { id: "es-g2", text: "Use please and thank you in a short exchange." },
    ],
    vocabulary: [
      {
        id: "es-v-hola",
        word: "hola",
        translation: "hello",
        pronunciation: "OH-lah",
        example: "Hola, Lucia.",
      },
      {
        id: "es-v-adios",
        word: "adios",
        translation: "goodbye",
        pronunciation: "ah-DYOS",
        example: "Adios, nos vemos manana.",
      },
      {
        id: "es-v-por-favor",
        word: "por favor",
        translation: "please",
        pronunciation: "por fah-VOR",
        example: "Un cafe, por favor.",
      },
      {
        id: "es-v-gracias",
        word: "gracias",
        translation: "thank you",
        pronunciation: "GRAH-syahs",
        example: "Gracias por tu ayuda.",
      },
    ],
    phrases: [
      {
        id: "es-p-greeting",
        text: "Hola, mucho gusto.",
        translation: "Hello, nice to meet you.",
        pronunciation: "OH-lah, MOO-choh GOOS-toh",
        usageTip: "Use it when meeting someone for the first time.",
      },
      {
        id: "es-p-thanks",
        text: "Gracias, adios.",
        translation: "Thanks, goodbye.",
        pronunciation: "GRAH-syahs, ah-DYOS",
        usageTip: "A simple polite ending to a short conversation.",
      },
    ],
    activities: [
      {
        id: "es-a1",
        type: "flashcards",
        title: "Word warm-up",
        instructions: "Review the greeting words before speaking.",
        prompt: "Flip through hola, adios, por favor, and gracias.",
        focus: "vocabulary",
        targetVocabularyIds: [
          "es-v-hola",
          "es-v-adios",
          "es-v-por-favor",
          "es-v-gracias",
        ],
      },
      {
        id: "es-a2",
        type: "listen-and-repeat",
        title: "Repeat the phrase",
        instructions: "Listen once, then say the full phrase out loud.",
        prompt: "Repeat: Hola, mucho gusto.",
        focus: "listening",
        targetPhraseIds: ["es-p-greeting"],
        sampleAnswer: "Hola, mucho gusto.",
      },
      {
        id: "es-a3",
        type: "chat",
        title: "Mini conversation",
        instructions: "Answer the teacher with one polite phrase.",
        prompt: "The teacher says: Hola. How do you reply politely?",
        focus: "conversation",
        targetPhraseIds: ["es-p-greeting"],
        sampleAnswer: "Hola, mucho gusto.",
      },
      {
        id: "es-a4",
        type: "speak",
        title: "Speak with confidence",
        instructions: "Say a goodbye phrase with a thank you.",
        prompt: "Say: Gracias, adios.",
        focus: "speaking",
        targetPhraseIds: ["es-p-thanks"],
        sampleAnswer: "Gracias, adios.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You are a warm Spanish tutor for absolute beginners. Speak slowly, keep sentences short, and correct only one thing at a time.",
      openingLine: "Hola. Today we will practice simple greetings together.",
      speakingChallenge:
        "Ask the learner to greet you, say thank you, and end the conversation politely.",
      correctionStyle:
        "Praise the attempt first, then model the correct pronunciation in simple syllables.",
      celebrationLine: "Excelente. You just finished your first Spanish conversation.",
    },
  },
  {
    id: "es-introductions",
    unitId: "es-basics",
    languageCode: "es",
    order: 2,
    title: "My name is...",
    description: "Introduce yourself and say where you are from.",
    difficulty: "beginner",
    estimatedMinutes: 7,
    xpReward: 12,
    goals: [
      { id: "es-i1", text: "Say your name in Spanish." },
      { id: "es-i2", text: "Say where you are from in one short sentence." },
    ],
    vocabulary: [
      {
        id: "es-v-soy",
        word: "soy",
        translation: "I am",
        pronunciation: "soy",
        example: "Soy Ana.",
      },
      {
        id: "es-v-me-llamo",
        word: "me llamo",
        translation: "my name is",
        pronunciation: "meh YAH-moh",
        example: "Me llamo Carlos.",
      },
      {
        id: "es-v-de",
        word: "de",
        translation: "from",
        pronunciation: "deh",
        example: "Soy de Vietnam.",
      },
    ],
    phrases: [
      {
        id: "es-p-name",
        text: "Me llamo Sofia.",
        translation: "My name is Sofia.",
        pronunciation: "meh YAH-moh soh-FEE-ah",
      },
      {
        id: "es-p-from",
        text: "Soy de Vietnam.",
        translation: "I am from Vietnam.",
        pronunciation: "soy deh vyet-NAM",
      },
    ],
    activities: [
      {
        id: "es-a5",
        type: "word-bank",
        title: "Build the sentence",
        instructions: "Put the words in order to introduce yourself.",
        prompt: "Build: Me llamo Sofia.",
        focus: "phrases",
        targetPhraseIds: ["es-p-name"],
        sampleAnswer: "Me llamo Sofia.",
      },
      {
        id: "es-a6",
        type: "listen-and-repeat",
        title: "Say where you are from",
        instructions: "Repeat the sentence and focus on smooth pacing.",
        prompt: "Repeat: Soy de Vietnam.",
        focus: "listening",
        targetPhraseIds: ["es-p-from"],
        sampleAnswer: "Soy de Vietnam.",
      },
      {
        id: "es-a7",
        type: "chat",
        title: "Teacher check-in",
        instructions: "Answer the teacher in one short line.",
        prompt: "The teacher asks: Como te llamas?",
        focus: "conversation",
        targetPhraseIds: ["es-p-name"],
        sampleAnswer: "Me llamo Sofia.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You are a friendly Spanish tutor guiding a first self-introduction. Keep the learner speaking in short, successful phrases.",
      openingLine: "Vamos a presentarnos. Let us introduce ourselves.",
      speakingChallenge:
        "Ask the learner for their name and where they are from, one question at a time.",
      correctionStyle:
        "Correct gently by repeating the learner's answer with improved pronunciation and pacing.",
      celebrationLine:
        "Muy bien. You can now introduce yourself in simple Spanish.",
    },
  },
  {
    id: "fr-greetings",
    unitId: "fr-basics",
    languageCode: "fr",
    order: 1,
    title: "Bonjour Basics",
    description: "Learn your first French greetings and polite words.",
    difficulty: "beginner",
    estimatedMinutes: 6,
    xpReward: 10,
    goals: [
      { id: "fr-g1", text: "Say hello and goodbye in French." },
      { id: "fr-g2", text: "Use a polite thank you naturally." },
    ],
    vocabulary: [
      {
        id: "fr-v-bonjour",
        word: "bonjour",
        translation: "hello",
        pronunciation: "bohn-ZHOOR",
        example: "Bonjour, Emma.",
      },
      {
        id: "fr-v-au-revoir",
        word: "au revoir",
        translation: "goodbye",
        pronunciation: "oh ruh-VWAR",
        example: "Au revoir, a demain.",
      },
      {
        id: "fr-v-merci",
        word: "merci",
        translation: "thank you",
        pronunciation: "mehr-SEE",
        example: "Merci beaucoup.",
      },
      {
        id: "fr-v-sil-vous-plait",
        word: "s'il vous plait",
        translation: "please",
        pronunciation: "seel voo PLEH",
        example: "Un the, s'il vous plait.",
      },
    ],
    phrases: [
      {
        id: "fr-p-greeting",
        text: "Bonjour, enchanté.",
        translation: "Hello, nice to meet you.",
        pronunciation: "bohn-ZHOOR, ahn-shahn-TAY",
      },
      {
        id: "fr-p-thanks",
        text: "Merci, au revoir.",
        translation: "Thank you, goodbye.",
        pronunciation: "mehr-SEE, oh ruh-VWAR",
      },
    ],
    activities: [
      {
        id: "fr-a1",
        type: "flashcards",
        title: "Meet the words",
        instructions: "Study the four core greeting words.",
        prompt: "Review bonjour, au revoir, merci, and s'il vous plait.",
        focus: "vocabulary",
        targetVocabularyIds: [
          "fr-v-bonjour",
          "fr-v-au-revoir",
          "fr-v-merci",
          "fr-v-sil-vous-plait",
        ],
      },
      {
        id: "fr-a2",
        type: "listen-and-repeat",
        title: "Greeting practice",
        instructions: "Repeat the phrase in one smooth sentence.",
        prompt: "Repeat: Bonjour, enchanté.",
        focus: "listening",
        targetPhraseIds: ["fr-p-greeting"],
        sampleAnswer: "Bonjour, enchanté.",
      },
      {
        id: "fr-a3",
        type: "speak",
        title: "Polite goodbye",
        instructions: "Say a polite ending phrase clearly.",
        prompt: "Say: Merci, au revoir.",
        focus: "speaking",
        targetPhraseIds: ["fr-p-thanks"],
        sampleAnswer: "Merci, au revoir.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You are a cheerful French tutor for beginners. Use very short phrases, speak slowly, and keep the learner encouraged.",
      openingLine: "Bonjour. We will practice easy French greetings together.",
      speakingChallenge:
        "Invite the learner to greet you, thank you, and say goodbye in French.",
      correctionStyle:
        "Use light pronunciation coaching and repeat difficult sounds one chunk at a time.",
      celebrationLine: "Super. You just completed your first French greeting exchange.",
    },
  },
  {
    id: "fr-introductions",
    unitId: "fr-basics",
    languageCode: "fr",
    order: 2,
    title: "Je m'appelle...",
    description: "Introduce yourself in short, simple French.",
    difficulty: "beginner",
    estimatedMinutes: 7,
    xpReward: 12,
    goals: [
      { id: "fr-i1", text: "Say your name in French." },
      { id: "fr-i2", text: "Say where you are from with a simple phrase." },
    ],
    vocabulary: [
      {
        id: "fr-v-je-suis",
        word: "je suis",
        translation: "I am",
        pronunciation: "zhuh swee",
        example: "Je suis Minh.",
      },
      {
        id: "fr-v-je-mappelle",
        word: "je m'appelle",
        translation: "my name is",
        pronunciation: "zhuh mah-PELL",
        example: "Je m'appelle Lea.",
      },
      {
        id: "fr-v-de",
        word: "de",
        translation: "from",
        pronunciation: "duh",
        example: "Je suis du Vietnam.",
      },
    ],
    phrases: [
      {
        id: "fr-p-name",
        text: "Je m'appelle Lea.",
        translation: "My name is Lea.",
        pronunciation: "zhuh mah-PELL LAY-ah",
      },
      {
        id: "fr-p-from",
        text: "Je suis du Vietnam.",
        translation: "I am from Vietnam.",
        pronunciation: "zhuh swee du vyet-NAM",
      },
    ],
    activities: [
      {
        id: "fr-a4",
        type: "word-bank",
        title: "Name builder",
        instructions: "Arrange the words to make an introduction.",
        prompt: "Build: Je m'appelle Lea.",
        focus: "phrases",
        targetPhraseIds: ["fr-p-name"],
        sampleAnswer: "Je m'appelle Lea.",
      },
      {
        id: "fr-a5",
        type: "chat",
        title: "Reply to the teacher",
        instructions: "Answer with your name in one sentence.",
        prompt: "The teacher asks: Comment tu t'appelles?",
        focus: "conversation",
        targetPhraseIds: ["fr-p-name"],
        sampleAnswer: "Je m'appelle Lea.",
      },
      {
        id: "fr-a6",
        type: "speak",
        title: "Where are you from?",
        instructions: "Say the sentence smoothly and clearly.",
        prompt: "Say: Je suis du Vietnam.",
        focus: "speaking",
        targetPhraseIds: ["fr-p-from"],
        sampleAnswer: "Je suis du Vietnam.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You are a patient French tutor helping a beginner introduce themselves. Keep practice short, positive, and easy to repeat.",
      openingLine: "Salut. Let us practice your first French self-introduction.",
      speakingChallenge:
        "Ask the learner their name, then ask where they are from in a separate turn.",
      correctionStyle:
        "Correct only one pronunciation point at a time and immediately let the learner try again.",
      celebrationLine:
        "Bravo. You can now share your name and origin in French.",
    },
  },
  {
    id: "ja-greetings",
    unitId: "ja-basics",
    languageCode: "ja",
    order: 1,
    title: "Konnichiwa Start",
    description: "Practice your first polite Japanese greetings.",
    difficulty: "beginner",
    estimatedMinutes: 6,
    xpReward: 10,
    goals: [
      { id: "ja-g1", text: "Say hello and thank you in Japanese." },
      { id: "ja-g2", text: "Use a simple polite goodbye phrase." },
    ],
    vocabulary: [
      {
        id: "ja-v-konnichiwa",
        word: "こんにちは",
        translation: "hello",
        pronunciation: "kohn-nee-chee-wah",
        example: "こんにちは、ゆきさん。",
      },
      {
        id: "ja-v-arigatou",
        word: "ありがとう",
        translation: "thank you",
        pronunciation: "ah-ree-gah-toh",
        example: "ありがとう、せんせい。",
      },
      {
        id: "ja-v-sayonara",
        word: "さようなら",
        translation: "goodbye",
        pronunciation: "sah-yoh-nah-rah",
        example: "さようなら、またね。",
      },
      {
        id: "ja-v-onegaishimasu",
        word: "おねがいします",
        translation: "please",
        pronunciation: "oh-neh-guy-shee-mahs",
        example: "よろしく おねがいします。",
      },
    ],
    phrases: [
      {
        id: "ja-p-greeting",
        text: "こんにちは。よろしくおねがいします。",
        translation: "Hello. Please be kind to me.",
        pronunciation: "kohn-nee-chee-wah. yoh-roh-shee-koo oh-neh-guy-shee-mahs",
        usageTip: "A friendly phrase when meeting someone new.",
      },
      {
        id: "ja-p-thanks",
        text: "ありがとう。さようなら。",
        translation: "Thank you. Goodbye.",
        pronunciation: "ah-ree-gah-toh. sah-yoh-nah-rah",
      },
    ],
    activities: [
      {
        id: "ja-a1",
        type: "flashcards",
        title: "Core greeting words",
        instructions: "Review each word and say it once.",
        prompt: "Study こんにちは, ありがとう, さようなら, and おねがいします.",
        focus: "vocabulary",
        targetVocabularyIds: [
          "ja-v-konnichiwa",
          "ja-v-arigatou",
          "ja-v-sayonara",
          "ja-v-onegaishimasu",
        ],
      },
      {
        id: "ja-a2",
        type: "listen-and-repeat",
        title: "Polite introduction line",
        instructions: "Repeat slowly and keep each sound clear.",
        prompt: "Repeat: こんにちは。よろしくおねがいします。",
        focus: "listening",
        targetPhraseIds: ["ja-p-greeting"],
        sampleAnswer: "こんにちは。よろしくおねがいします。",
      },
      {
        id: "ja-a3",
        type: "speak",
        title: "Thank and goodbye",
        instructions: "Say both phrases with a calm, polite tone.",
        prompt: "Say: ありがとう。さようなら。",
        focus: "speaking",
        targetPhraseIds: ["ja-p-thanks"],
        sampleAnswer: "ありがとう。さようなら。",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You are a kind Japanese tutor for total beginners. Use simple English support, introduce one phrase at a time, and coach slowly.",
      openingLine:
        "Konnichiwa. Today we will practice polite Japanese greetings.",
      speakingChallenge:
        "Ask the learner to greet you, thank you, and finish with a polite goodbye.",
      correctionStyle:
        "Model pronunciation by breaking Japanese into easy sound chunks and inviting a second attempt.",
      celebrationLine:
        "Yoku dekimashita. You completed your first Japanese greeting practice.",
    },
  },
  {
    id: "ja-introductions",
    unitId: "ja-basics",
    languageCode: "ja",
    order: 2,
    title: "Watashi wa...",
    description: "Say who you are with short and polite Japanese phrases.",
    difficulty: "beginner",
    estimatedMinutes: 7,
    xpReward: 12,
    goals: [
      { id: "ja-i1", text: "Say your name in Japanese." },
      { id: "ja-i2", text: "Use a polite self-introduction ending." },
    ],
    vocabulary: [
      {
        id: "ja-v-watashi",
        word: "わたし",
        translation: "I",
        pronunciation: "wah-tah-shee",
        example: "わたし は けん です。",
      },
      {
        id: "ja-v-desu",
        word: "です",
        translation: "am / is",
        pronunciation: "dess",
        example: "けん です。",
      },
      {
        id: "ja-v-hajimemashite",
        word: "はじめまして",
        translation: "nice to meet you",
        pronunciation: "hah-jee-meh-mah-sh-teh",
        example: "はじめまして。けん です。",
      },
    ],
    phrases: [
      {
        id: "ja-p-name",
        text: "わたし は けん です。",
        translation: "I am Ken.",
        pronunciation: "wah-tah-shee wah ken dess",
      },
      {
        id: "ja-p-nice",
        text: "はじめまして。わたし は けん です。",
        translation: "Nice to meet you. I am Ken.",
        pronunciation: "hah-jee-meh-mah-sh-teh. wah-tah-shee wah ken dess",
      },
    ],
    activities: [
      {
        id: "ja-a4",
        type: "word-bank",
        title: "Put the intro together",
        instructions: "Arrange the short Japanese phrase in order.",
        prompt: "Build: わたし は けん です。",
        focus: "phrases",
        targetPhraseIds: ["ja-p-name"],
        sampleAnswer: "わたし は けん です。",
      },
      {
        id: "ja-a5",
        type: "listen-and-repeat",
        title: "Polite full introduction",
        instructions: "Repeat the phrase slowly, one part at a time.",
        prompt: "Repeat: はじめまして。わたし は けん です。",
        focus: "listening",
        targetPhraseIds: ["ja-p-nice"],
        sampleAnswer: "はじめまして。わたし は けん です。",
      },
      {
        id: "ja-a6",
        type: "chat",
        title: "Introduce yourself to the teacher",
        instructions: "Reply with one short self-introduction.",
        prompt: "The teacher says: はじめまして。",
        focus: "conversation",
        targetPhraseIds: ["ja-p-nice"],
        sampleAnswer: "はじめまして。わたし は けん です。",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You are a supportive Japanese tutor helping a learner deliver their first self-introduction. Use short repetitions and lots of encouragement.",
      openingLine:
        "Hajimemashite. Let us practice a short Japanese self-introduction.",
      speakingChallenge:
        "Ask the learner to say nice to meet you and then say their name in one short phrase.",
      correctionStyle:
        "Keep corrections brief, focus on rhythm and pronunciation, and let the learner repeat right away.",
      celebrationLine:
        "Sugoi. You can now introduce yourself politely in Japanese.",
    },
  },
];

export function getLessonsForUnit(unitId: string) {
  return lessons
    .filter((lesson) => lesson.unitId === unitId)
    .sort((left, right) => left.order - right.order);
}

export function getLessonsForLanguage(languageCode: LanguageCode) {
  return lessons
    .filter((lesson) => lesson.languageCode === languageCode)
    .sort((left, right) => left.order - right.order);
}

export function getLessonById(lessonId: string) {
  return lessons.find((lesson) => lesson.id === lessonId);
}
