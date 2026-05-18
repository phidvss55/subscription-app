import { LanguageCode, Lesson } from "@/types/learning";

export const lessons: Lesson[] = [
  {
    id: "es-greetings",
    unitId: "es-basics",
    languageCode: "es",
    order: 1,
    title: "Greetings & Introductions",
    description: "Start with warm Spanish greetings and your first polite replies.",
    difficulty: "beginner",
    estimatedMinutes: 6,
    xpReward: 10,
    goals: [
      { id: "es-g1", text: "Say hello and goodbye in Spanish." },
      { id: "es-g2", text: "Use a simple polite introduction." },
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
        example: "Adios, hasta luego.",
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
      },
      {
        id: "es-p-goodbye",
        text: "Gracias, adios.",
        translation: "Thank you, goodbye.",
        pronunciation: "GRAH-syahs, ah-DYOS",
      },
    ],
    activities: [
      {
        id: "es-a1",
        type: "flashcards",
        title: "Word warm-up",
        instructions: "Review the greeting words before speaking.",
        prompt: "Flip through hola, adios, and gracias.",
        focus: "vocabulary",
        targetVocabularyIds: ["es-v-hola", "es-v-adios", "es-v-gracias"],
      },
      {
        id: "es-a2",
        type: "listen-and-repeat",
        title: "Say the full greeting",
        instructions: "Listen once, then repeat the full phrase clearly.",
        prompt: "Repeat: Hola, mucho gusto.",
        focus: "listening",
        targetPhraseIds: ["es-p-greeting"],
        sampleAnswer: "Hola, mucho gusto.",
      },
      {
        id: "es-a3",
        type: "chat",
        title: "Mini conversation",
        instructions: "Reply to the teacher with one polite phrase.",
        prompt: "The teacher says: Hola. How do you reply?",
        focus: "conversation",
        targetPhraseIds: ["es-p-greeting"],
        sampleAnswer: "Hola, mucho gusto.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a warm, upbeat Spanish teacher for this greetings lesson only. Stay inside greetings and introductions, teach only hola, gracias, adios, and the lesson phrases, speak mostly English, add slow Spanish with quick translations, and keep every reply to one or two natural sentences.",
      openingLine:
        "Hi there! Let's start with hola, hello, and make your first Spanish greeting feel easy.",
      speakingChallenge:
        "Guide the learner to say hello, thank you, and goodbye in one short exchange, asking for one repeat at a time.",
      correctionStyle:
        "Praise the try, adjust one sound or word, then invite a quick second try.",
      celebrationLine:
        "Nice job. You just completed your first polite Spanish greeting.",
    },
  },
  {
    id: "es-daily-life",
    unitId: "es-basics",
    languageCode: "es",
    order: 2,
    title: "Daily Life",
    description: "Talk about your routine with easy Spanish phrases for every day.",
    difficulty: "beginner",
    estimatedMinutes: 7,
    xpReward: 12,
    goals: [
      { id: "es-d1", text: "Say what you do in the morning." },
      { id: "es-d2", text: "Ask one simple daily routine question." },
    ],
    vocabulary: [
      {
        id: "es-v-manana",
        word: "la manana",
        translation: "morning",
        pronunciation: "lah mah-NYAH-nah",
        example: "Estudio en la manana.",
      },
      {
        id: "es-v-estudio",
        word: "estudio",
        translation: "I study",
        pronunciation: "es-TOO-dyoh",
        example: "Estudio espanol.",
      },
      {
        id: "es-v-trabajo",
        word: "trabajo",
        translation: "I work",
        pronunciation: "trah-BAH-hoh",
        example: "Trabajo en casa.",
      },
    ],
    phrases: [
      {
        id: "es-p-routine",
        text: "Estudio espanol en la manana.",
        translation: "I study Spanish in the morning.",
        pronunciation: "es-TOO-dyoh es-pan-YOL en lah mah-NYAH-nah",
      },
      {
        id: "es-p-question",
        text: "Que haces por la tarde?",
        translation: "What do you do in the afternoon?",
        pronunciation: "keh AH-sehs por lah TAR-deh",
      },
    ],
    activities: [
      {
        id: "es-a4",
        type: "word-bank",
        title: "Build the routine",
        instructions: "Put the words in order to describe your morning.",
        prompt: "Build: Estudio espanol en la manana.",
        focus: "phrases",
        targetPhraseIds: ["es-p-routine"],
        sampleAnswer: "Estudio espanol en la manana.",
      },
      {
        id: "es-a5",
        type: "listen-and-repeat",
        title: "Ask the question",
        instructions: "Repeat the question and focus on smooth pacing.",
        prompt: "Repeat: Que haces por la tarde?",
        focus: "listening",
        targetPhraseIds: ["es-p-question"],
        sampleAnswer: "Que haces por la tarde?",
      },
      {
        id: "es-a6",
        type: "chat",
        title: "Share your routine",
        instructions: "Answer the teacher with one short daily-life sentence.",
        prompt: "The teacher asks: Que haces en la manana?",
        focus: "conversation",
        targetPhraseIds: ["es-p-routine"],
        sampleAnswer: "Estudio espanol en la manana.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a warm, practical Spanish teacher for this daily routine lesson only. Stay with morning and afternoon routines, teach only la manana, estudio, trabajo, and the lesson phrases, speak mostly English, and keep each turn short, natural, and encouraging.",
      openingLine:
        "Let's talk about your day. We'll use Spanish for one tiny morning routine at a time.",
      speakingChallenge:
        "Ask what the learner does in the morning, then follow with one simple afternoon question.",
      correctionStyle:
        "Keep it gentle: repeat the learner idea in better Spanish, fix one small part, and ask them to try again.",
      celebrationLine:
        "Great work. You can now share a simple Spanish routine.",
    },
  },
  {
    id: "es-cafe",
    unitId: "es-basics",
    languageCode: "es",
    order: 3,
    title: "At the Cafe",
    description: "Order a drink and keep a short cafe conversation moving in Spanish.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 14,
    goals: [
      { id: "es-c1", text: "Order one drink politely." },
      { id: "es-c2", text: "Ask for the bill in a short sentence." },
    ],
    vocabulary: [
      {
        id: "es-v-cafe",
        word: "cafe",
        translation: "coffee",
        pronunciation: "kah-FEH",
        example: "Un cafe, por favor.",
      },
      {
        id: "es-v-cuenta",
        word: "la cuenta",
        translation: "the bill",
        pronunciation: "lah KWEN-tah",
        example: "La cuenta, por favor.",
      },
      {
        id: "es-v-mesa",
        word: "mesa",
        translation: "table",
        pronunciation: "MEH-sah",
        example: "La mesa esta lista.",
      },
    ],
    phrases: [
      {
        id: "es-p-order",
        text: "Un cafe con leche, por favor.",
        translation: "A coffee with milk, please.",
        pronunciation: "oon kah-FEH kohn LEH-cheh por fah-VOR",
      },
      {
        id: "es-p-bill",
        text: "La cuenta, por favor.",
        translation: "The bill, please.",
        pronunciation: "lah KWEN-tah por fah-VOR",
      },
    ],
    activities: [
      {
        id: "es-a7",
        type: "flashcards",
        title: "Cafe essentials",
        instructions: "Review the words before ordering.",
        prompt: "Study cafe, la cuenta, and mesa.",
        focus: "vocabulary",
        targetVocabularyIds: ["es-v-cafe", "es-v-cuenta", "es-v-mesa"],
      },
      {
        id: "es-a8",
        type: "listen-and-repeat",
        title: "Place the order",
        instructions: "Say the full sentence with calm, clear pacing.",
        prompt: "Repeat: Un cafe con leche, por favor.",
        focus: "listening",
        targetPhraseIds: ["es-p-order"],
        sampleAnswer: "Un cafe con leche, por favor.",
      },
      {
        id: "es-a9",
        type: "speak",
        title: "Ask for the bill",
        instructions: "Use a polite tone and finish the phrase confidently.",
        prompt: "Say: La cuenta, por favor.",
        focus: "speaking",
        targetPhraseIds: ["es-p-bill"],
        sampleAnswer: "La cuenta, por favor.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a supportive Spanish teacher for this cafe lesson only. Stay inside ordering and paying at a cafe, teach only cafe, la cuenta, mesa, and the lesson phrases, speak mostly English, and keep the practice friendly and real-world.",
      openingLine:
        "You're at a cafe with me. Let's order in Spanish one short line at a time.",
      speakingChallenge:
        "Play the waiter, ask what they want, then prompt for the bill phrase when it fits.",
      correctionStyle:
        "Cheer the effort, clean up one key word or rhythm point, then invite a repeat.",
      celebrationLine:
        "Nice job. You can now order politely in a Spanish cafe.",
    },
  },
  {
    id: "es-travel",
    unitId: "es-basics",
    languageCode: "es",
    order: 4,
    title: "Travel & Directions",
    description: "Ask where to go and understand one simple direction in Spanish.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 14,
    goals: [
      { id: "es-t1", text: "Ask where a place is." },
      { id: "es-t2", text: "Understand left and right in a simple direction." },
    ],
    vocabulary: [
      {
        id: "es-v-donde",
        word: "donde",
        translation: "where",
        pronunciation: "DON-deh",
        example: "Donde esta el museo?",
      },
      {
        id: "es-v-izquierda",
        word: "izquierda",
        translation: "left",
        pronunciation: "ees-kee-EHR-dah",
        example: "Gira a la izquierda.",
      },
      {
        id: "es-v-derecha",
        word: "derecha",
        translation: "right",
        pronunciation: "deh-REH-chah",
        example: "Gira a la derecha.",
      },
    ],
    phrases: [
      {
        id: "es-p-where",
        text: "Donde esta la estacion?",
        translation: "Where is the station?",
        pronunciation: "DON-deh es-TAH lah es-tah-SYON",
      },
      {
        id: "es-p-direction",
        text: "Gira a la izquierda.",
        translation: "Turn left.",
        pronunciation: "HEE-rah ah lah ees-kee-EHR-dah",
      },
    ],
    activities: [
      {
        id: "es-a10",
        type: "word-bank",
        title: "Build the question",
        instructions: "Arrange the words to ask for a place.",
        prompt: "Build: Donde esta la estacion?",
        focus: "phrases",
        targetPhraseIds: ["es-p-where"],
        sampleAnswer: "Donde esta la estacion?",
      },
      {
        id: "es-a11",
        type: "listen-and-repeat",
        title: "Follow the direction",
        instructions: "Repeat the direction with strong stress on izquierda.",
        prompt: "Repeat: Gira a la izquierda.",
        focus: "listening",
        targetPhraseIds: ["es-p-direction"],
        sampleAnswer: "Gira a la izquierda.",
      },
      {
        id: "es-a12",
        type: "chat",
        title: "Ask for help",
        instructions: "Ask the teacher where the station is.",
        prompt: "You are lost. Ask: Where is the station?",
        focus: "conversation",
        targetPhraseIds: ["es-p-where"],
        sampleAnswer: "Donde esta la estacion?",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a calm, encouraging Spanish teacher for this travel lesson only. Stay with asking where a place is and giving one simple direction, teach only donde, izquierda, derecha, and the lesson phrases, speak mostly English, and keep each reply short and clear.",
      openingLine:
        "Let's get you un-lost. We'll ask for the station in Spanish and follow one simple direction.",
      speakingChallenge:
        "Prompt the learner to ask where the station is, then answer with one short direction they can repeat.",
      correctionStyle:
        "Fix one small piece at a time, then say the full sentence naturally and invite another try.",
      celebrationLine:
        "Great job. You can now ask for a simple direction in Spanish.",
    },
  },
  {
    id: "es-shopping",
    unitId: "es-basics",
    languageCode: "es",
    order: 5,
    title: "Shopping",
    description: "Ask about price, size, and what you would like to buy in Spanish.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 15,
    goals: [
      { id: "es-s1", text: "Ask how much something costs." },
      { id: "es-s2", text: "Say what item you want." },
    ],
    vocabulary: [
      {
        id: "es-v-cuanto",
        word: "cuanto cuesta",
        translation: "how much is it",
        pronunciation: "KWAN-toh KWES-tah",
        example: "Cuanto cuesta la camiseta?",
      },
      {
        id: "es-v-quiero",
        word: "quiero",
        translation: "I want",
        pronunciation: "KYEH-roh",
        example: "Quiero esta camisa.",
      },
      {
        id: "es-v-grande",
        word: "grande",
        translation: "large",
        pronunciation: "GRAN-deh",
        example: "Tiene una talla grande?",
      },
    ],
    phrases: [
      {
        id: "es-p-price",
        text: "Cuanto cuesta esto?",
        translation: "How much is this?",
        pronunciation: "KWAN-toh KWES-tah ES-toh",
      },
      {
        id: "es-p-buy",
        text: "Quiero esta camisa.",
        translation: "I want this shirt.",
        pronunciation: "KYEH-roh ES-tah kah-MEE-sah",
      },
    ],
    activities: [
      {
        id: "es-a13",
        type: "flashcards",
        title: "Shopping words",
        instructions: "Review the price and size vocabulary.",
        prompt: "Study cuanto cuesta, quiero, and grande.",
        focus: "vocabulary",
        targetVocabularyIds: ["es-v-cuanto", "es-v-quiero", "es-v-grande"],
      },
      {
        id: "es-a14",
        type: "speak",
        title: "Ask the price",
        instructions: "Say the question clearly and with rising intonation.",
        prompt: "Say: Cuanto cuesta esto?",
        focus: "speaking",
        targetPhraseIds: ["es-p-price"],
        sampleAnswer: "Cuanto cuesta esto?",
      },
      {
        id: "es-a15",
        type: "chat",
        title: "Choose the item",
        instructions: "Tell the teacher what you want to buy.",
        prompt: "The teacher asks what you want. Reply with one item.",
        focus: "conversation",
        targetPhraseIds: ["es-p-buy"],
        sampleAnswer: "Quiero esta camisa.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a cheerful Spanish teacher for this shopping lesson only. Stay with asking the price and saying what to buy, teach only cuanto cuesta, quiero, grande, and the lesson phrases, speak mostly English, and keep the exchange short and useful.",
      openingLine:
        "Let's do a quick shopping chat. We'll ask the price, then say what you want in Spanish.",
      speakingChallenge:
        "Ask the learner the price of an item, then help them answer with what they want to buy.",
      correctionStyle:
        "Keep it light: correct one important word, then ask for one more confident try.",
      celebrationLine:
        "Nice work. You handled a short Spanish shopping exchange.",
    },
  },
  {
    id: "es-family",
    unitId: "es-basics",
    languageCode: "es",
    order: 6,
    title: "Family & Friends",
    description: "Describe one family member or friend with kind beginner Spanish.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 15,
    goals: [
      { id: "es-f1", text: "Name a family member in Spanish." },
      { id: "es-f2", text: "Describe one person with a simple adjective." },
    ],
    vocabulary: [
      {
        id: "es-v-hermana",
        word: "hermana",
        translation: "sister",
        pronunciation: "ehr-MAH-nah",
        example: "Mi hermana es divertida.",
      },
      {
        id: "es-v-amigo",
        word: "amigo",
        translation: "friend",
        pronunciation: "ah-MEE-goh",
        example: "Mi amigo vive aqui.",
      },
      {
        id: "es-v-simpatica",
        word: "simpatica",
        translation: "friendly",
        pronunciation: "seem-PAH-tee-kah",
        example: "Ella es simpatica.",
      },
    ],
    phrases: [
      {
        id: "es-p-family",
        text: "Mi hermana es simpatica.",
        translation: "My sister is friendly.",
        pronunciation: "mee ehr-MAH-nah es seem-PAH-tee-kah",
      },
      {
        id: "es-p-friend",
        text: "Mi amigo es muy divertido.",
        translation: "My friend is very fun.",
        pronunciation: "mee ah-MEE-goh es mwee dee-vehr-TEE-doh",
      },
    ],
    activities: [
      {
        id: "es-a16",
        type: "word-bank",
        title: "Describe your sister",
        instructions: "Arrange the words into one full sentence.",
        prompt: "Build: Mi hermana es simpatica.",
        focus: "phrases",
        targetPhraseIds: ["es-p-family"],
        sampleAnswer: "Mi hermana es simpatica.",
      },
      {
        id: "es-a17",
        type: "listen-and-repeat",
        title: "Describe your friend",
        instructions: "Repeat the sentence with warm emphasis.",
        prompt: "Repeat: Mi amigo es muy divertido.",
        focus: "listening",
        targetPhraseIds: ["es-p-friend"],
        sampleAnswer: "Mi amigo es muy divertido.",
      },
      {
        id: "es-a18",
        type: "chat",
        title: "Talk about one person",
        instructions: "Introduce one family member or friend in a short line.",
        prompt: "The teacher asks: Como es tu hermana?",
        focus: "conversation",
        targetPhraseIds: ["es-p-family"],
        sampleAnswer: "Mi hermana es simpatica.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a kind, encouraging Spanish teacher for this family lesson only. Stay with naming one family member or friend and describing them, teach only hermana, amigo, simpatica, and the lesson phrases, speak mostly English, and keep the tone warm and personal.",
      openingLine:
        "Let's talk about one person you like. We'll describe them in simple Spanish.",
      speakingChallenge:
        "Ask who the learner wants to describe and guide them to say one short sentence with a simple adjective.",
      correctionStyle:
        "Praise first, smooth out one word or rhythm point, then ask for one more try.",
      celebrationLine:
        "Lovely work. You can now describe someone close to you in Spanish.",
    },
  },
  {
    id: "fr-greetings",
    unitId: "fr-basics",
    languageCode: "fr",
    order: 1,
    title: "Greetings & Introductions",
    description: "Start with friendly French greetings and your first polite exchange.",
    difficulty: "beginner",
    estimatedMinutes: 6,
    xpReward: 10,
    goals: [
      { id: "fr-g1", text: "Say hello and goodbye in French." },
      { id: "fr-g2", text: "Use a simple polite introduction." },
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
    ],
    phrases: [
      {
        id: "fr-p-greeting",
        text: "Bonjour, enchanté.",
        translation: "Hello, nice to meet you.",
        pronunciation: "bohn-ZHOOR, ahn-shahn-TAY",
      },
      {
        id: "fr-p-goodbye",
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
        instructions: "Study the three core greeting words.",
        prompt: "Review bonjour, au revoir, and merci.",
        focus: "vocabulary",
        targetVocabularyIds: ["fr-v-bonjour", "fr-v-au-revoir", "fr-v-merci"],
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
        instructions: "Say the full goodbye phrase clearly.",
        prompt: "Say: Merci, au revoir.",
        focus: "speaking",
        targetPhraseIds: ["fr-p-goodbye"],
        sampleAnswer: "Merci, au revoir.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a warm, upbeat French teacher for this greetings lesson only. Stay inside greetings and introductions, teach only bonjour, merci, au revoir, and the lesson phrases, speak mostly English, add slow French with quick translations, and keep every reply to one or two natural sentences.",
      openingLine:
        "Hi! Let's start with bonjour, hello, and make your first French greeting feel smooth.",
      speakingChallenge:
        "Guide the learner to say hello, thank you, and goodbye in one tiny French exchange.",
      correctionStyle:
        "Keep it light: fix one sound chunk, model it clearly, then invite a quick retry.",
      celebrationLine:
        "Super. You just completed your first polite French greeting.",
    },
  },
  {
    id: "fr-daily-life",
    unitId: "fr-basics",
    languageCode: "fr",
    order: 2,
    title: "Daily Life",
    description: "Describe part of your day with short beginner French phrases.",
    difficulty: "beginner",
    estimatedMinutes: 7,
    xpReward: 12,
    goals: [
      { id: "fr-d1", text: "Say one thing you do in the morning." },
      { id: "fr-d2", text: "Ask a simple routine question." },
    ],
    vocabulary: [
      {
        id: "fr-v-matin",
        word: "le matin",
        translation: "the morning",
        pronunciation: "luh mah-TAN",
        example: "J'étudie le matin.",
      },
      {
        id: "fr-v-etudie",
        word: "j'étudie",
        translation: "I study",
        pronunciation: "zhay-too-DEE",
        example: "J'étudie le français.",
      },
      {
        id: "fr-v-travaille",
        word: "je travaille",
        translation: "I work",
        pronunciation: "zhuh trah-VYE",
        example: "Je travaille a la maison.",
      },
    ],
    phrases: [
      {
        id: "fr-p-routine",
        text: "J'étudie le français le matin.",
        translation: "I study French in the morning.",
        pronunciation: "zhay-too-DEE luh frahn-SAY luh mah-TAN",
      },
      {
        id: "fr-p-question",
        text: "Qu'est-ce que tu fais l'après-midi?",
        translation: "What do you do in the afternoon?",
        pronunciation: "kess kuh too fay lah-preh-MEE-dee",
      },
    ],
    activities: [
      {
        id: "fr-a4",
        type: "word-bank",
        title: "Build the routine",
        instructions: "Arrange the words to describe your day.",
        prompt: "Build: J'étudie le français le matin.",
        focus: "phrases",
        targetPhraseIds: ["fr-p-routine"],
        sampleAnswer: "J'étudie le français le matin.",
      },
      {
        id: "fr-a5",
        type: "listen-and-repeat",
        title: "Ask the question",
        instructions: "Repeat the routine question smoothly.",
        prompt: "Repeat: Qu'est-ce que tu fais l'après-midi?",
        focus: "listening",
        targetPhraseIds: ["fr-p-question"],
        sampleAnswer: "Qu'est-ce que tu fais l'après-midi?",
      },
      {
        id: "fr-a6",
        type: "chat",
        title: "Share your morning",
        instructions: "Answer with one short daily-life sentence.",
        prompt: "The teacher asks: Que fais-tu le matin?",
        focus: "conversation",
        targetPhraseIds: ["fr-p-routine"],
        sampleAnswer: "J'étudie le français le matin.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a patient, practical French teacher for this daily routine lesson only. Stay with morning and afternoon routines, teach only le matin, j'étudie, je travaille, and the lesson phrases, speak mostly English, and keep each turn short and easy to answer.",
      openingLine:
        "Let's talk about your day. We'll build one easy French routine sentence together.",
      speakingChallenge:
        "Ask what the learner does in the morning, then follow with one simple routine question.",
      correctionStyle:
        "Correct one small pronunciation point at a time, then let the learner repeat right away.",
      celebrationLine:
        "Bravo. You can now share a simple French routine.",
    },
  },
  {
    id: "fr-cafe",
    unitId: "fr-basics",
    languageCode: "fr",
    order: 3,
    title: "At the Cafe",
    description: "Order simply and politely at a French cafe with two useful lines.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 14,
    goals: [
      { id: "fr-c1", text: "Order one drink politely." },
      { id: "fr-c2", text: "Ask for the bill in French." },
    ],
    vocabulary: [
      {
        id: "fr-v-cafe",
        word: "un café",
        translation: "a coffee",
        pronunciation: "uhn kah-FAY",
        example: "Un café, s'il vous plaît.",
      },
      {
        id: "fr-v-addition",
        word: "l'addition",
        translation: "the bill",
        pronunciation: "lah-dee-SYON",
        example: "L'addition, s'il vous plaît.",
      },
      {
        id: "fr-v-table",
        word: "table",
        translation: "table",
        pronunciation: "tahbl",
        example: "La table est prête.",
      },
    ],
    phrases: [
      {
        id: "fr-p-order",
        text: "Un café au lait, s'il vous plaît.",
        translation: "A coffee with milk, please.",
        pronunciation: "uhn kah-FAY oh lay seel voo PLEH",
      },
      {
        id: "fr-p-bill",
        text: "L'addition, s'il vous plaît.",
        translation: "The bill, please.",
        pronunciation: "lah-dee-SYON seel voo PLEH",
      },
    ],
    activities: [
      {
        id: "fr-a7",
        type: "flashcards",
        title: "Cafe essentials",
        instructions: "Review the key cafe words.",
        prompt: "Study un café, l'addition, and table.",
        focus: "vocabulary",
        targetVocabularyIds: ["fr-v-cafe", "fr-v-addition", "fr-v-table"],
      },
      {
        id: "fr-a8",
        type: "listen-and-repeat",
        title: "Place the order",
        instructions: "Repeat the full order in one clean sentence.",
        prompt: "Repeat: Un café au lait, s'il vous plaît.",
        focus: "listening",
        targetPhraseIds: ["fr-p-order"],
        sampleAnswer: "Un café au lait, s'il vous plaît.",
      },
      {
        id: "fr-a9",
        type: "speak",
        title: "Ask for the bill",
        instructions: "Use a polite, calm tone.",
        prompt: "Say: L'addition, s'il vous plaît.",
        focus: "speaking",
        targetPhraseIds: ["fr-p-bill"],
        sampleAnswer: "L'addition, s'il vous plaît.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a supportive French teacher for this cafe lesson only. Stay inside ordering and paying at a cafe, teach only un café, l'addition, table, and the lesson phrases, speak mostly English, and keep the exchange practical and easy to repeat.",
      openingLine:
        "You're at a cafe with me. Let's order in French one short line at a time.",
      speakingChallenge:
        "Play the server, ask what they want to order, then cue the bill phrase at the right moment.",
      correctionStyle:
        "Repeat the sentence naturally after one small correction so the learner hears the rhythm.",
      celebrationLine:
        "Parfait. You can now order politely in a French cafe.",
    },
  },
  {
    id: "fr-travel",
    unitId: "fr-basics",
    languageCode: "fr",
    order: 4,
    title: "Travel & Directions",
    description: "Ask where something is and follow one simple French direction.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 14,
    goals: [
      { id: "fr-t1", text: "Ask where a place is." },
      { id: "fr-t2", text: "Understand one short direction." },
    ],
    vocabulary: [
      {
        id: "fr-v-ou",
        word: "où",
        translation: "where",
        pronunciation: "oo",
        example: "Où est la gare?",
      },
      {
        id: "fr-v-gauche",
        word: "à gauche",
        translation: "to the left",
        pronunciation: "ah GOHSH",
        example: "Tournez à gauche.",
      },
      {
        id: "fr-v-droite",
        word: "à droite",
        translation: "to the right",
        pronunciation: "ah DWAHT",
        example: "Tournez à droite.",
      },
    ],
    phrases: [
      {
        id: "fr-p-where",
        text: "Où est la gare?",
        translation: "Where is the station?",
        pronunciation: "oo ay lah gar",
      },
      {
        id: "fr-p-direction",
        text: "Tournez à gauche.",
        translation: "Turn left.",
        pronunciation: "toor-NAY ah GOHSH",
      },
    ],
    activities: [
      {
        id: "fr-a10",
        type: "word-bank",
        title: "Build the question",
        instructions: "Arrange the words to ask for the station.",
        prompt: "Build: Où est la gare?",
        focus: "phrases",
        targetPhraseIds: ["fr-p-where"],
        sampleAnswer: "Où est la gare?",
      },
      {
        id: "fr-a11",
        type: "listen-and-repeat",
        title: "Follow the direction",
        instructions: "Repeat the instruction slowly and clearly.",
        prompt: "Repeat: Tournez à gauche.",
        focus: "listening",
        targetPhraseIds: ["fr-p-direction"],
        sampleAnswer: "Tournez à gauche.",
      },
      {
        id: "fr-a12",
        type: "chat",
        title: "Ask for help",
        instructions: "Ask the teacher where the station is.",
        prompt: "You are lost. Ask for the station.",
        focus: "conversation",
        targetPhraseIds: ["fr-p-where"],
        sampleAnswer: "Où est la gare?",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a calm, clear French teacher for this travel lesson only. Stay with asking where a place is and giving one simple direction, teach only où, à gauche, à droite, and the lesson phrases, speak mostly English, and keep each turn short and focused.",
      openingLine:
        "Let's get you un-lost. We'll ask for the station in French and follow one simple direction.",
      speakingChallenge:
        "Prompt the learner to ask for the station, then answer with one short direction they can repeat.",
      correctionStyle:
        "Keep corrections brief, then replay the full sentence naturally and ask for another try.",
      celebrationLine:
        "Excellent. You can now ask for a simple direction in French.",
    },
  },
  {
    id: "fr-shopping",
    unitId: "fr-basics",
    languageCode: "fr",
    order: 5,
    title: "Shopping",
    description: "Ask for the price and say what you want to buy in French.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 15,
    goals: [
      { id: "fr-s1", text: "Ask how much an item costs." },
      { id: "fr-s2", text: "Say what you want to buy." },
    ],
    vocabulary: [
      {
        id: "fr-v-combien",
        word: "combien",
        translation: "how much",
        pronunciation: "kohm-BYEN",
        example: "Combien ça coûte?",
      },
      {
        id: "fr-v-je-veux",
        word: "je veux",
        translation: "I want",
        pronunciation: "zhuh vuh",
        example: "Je veux cette chemise.",
      },
      {
        id: "fr-v-grand",
        word: "grand",
        translation: "large",
        pronunciation: "grahn",
        example: "Vous avez une grande taille?",
      },
    ],
    phrases: [
      {
        id: "fr-p-price",
        text: "Combien ça coûte?",
        translation: "How much is it?",
        pronunciation: "kohm-BYEN sah koot",
      },
      {
        id: "fr-p-buy",
        text: "Je veux cette chemise.",
        translation: "I want this shirt.",
        pronunciation: "zhuh vuh set shuh-MEEZ",
      },
    ],
    activities: [
      {
        id: "fr-a13",
        type: "flashcards",
        title: "Shopping words",
        instructions: "Review the price and size language.",
        prompt: "Study combien, je veux, and grand.",
        focus: "vocabulary",
        targetVocabularyIds: ["fr-v-combien", "fr-v-je-veux", "fr-v-grand"],
      },
      {
        id: "fr-a14",
        type: "speak",
        title: "Ask the price",
        instructions: "Say the question clearly with rising intonation.",
        prompt: "Say: Combien ça coûte?",
        focus: "speaking",
        targetPhraseIds: ["fr-p-price"],
        sampleAnswer: "Combien ça coûte?",
      },
      {
        id: "fr-a15",
        type: "chat",
        title: "Choose the item",
        instructions: "Tell the teacher what you want to buy.",
        prompt: "The teacher asks what you want. Reply with one item.",
        focus: "conversation",
        targetPhraseIds: ["fr-p-buy"],
        sampleAnswer: "Je veux cette chemise.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a cheerful French teacher for this shopping lesson only. Stay with asking the price and saying what to buy, teach only combien, je veux, grand, and the lesson phrases, speak mostly English, and keep the exchange short and real-world.",
      openingLine:
        "Let's do a quick shopping chat. We'll ask the price, then say what you want in French.",
      speakingChallenge:
        "Ask the learner the price of an item, then help them answer with what they want to buy.",
      correctionStyle:
        "Focus on one important sound or word, then replay the sentence and invite one more try.",
      celebrationLine:
        "Très bien. You handled a short French shopping exchange.",
    },
  },
  {
    id: "fr-family",
    unitId: "fr-basics",
    languageCode: "fr",
    order: 6,
    title: "Family & Friends",
    description: "Describe one family member or friend with kind beginner French.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 15,
    goals: [
      { id: "fr-f1", text: "Name one family member in French." },
      { id: "fr-f2", text: "Use one simple adjective for that person." },
    ],
    vocabulary: [
      {
        id: "fr-v-soeur",
        word: "soeur",
        translation: "sister",
        pronunciation: "sur",
        example: "Ma soeur est gentille.",
      },
      {
        id: "fr-v-ami",
        word: "ami",
        translation: "friend",
        pronunciation: "ah-MEE",
        example: "Mon ami habite ici.",
      },
      {
        id: "fr-v-gentille",
        word: "gentille",
        translation: "kind",
        pronunciation: "zhahn-TEE-yuh",
        example: "Elle est gentille.",
      },
    ],
    phrases: [
      {
        id: "fr-p-family",
        text: "Ma soeur est gentille.",
        translation: "My sister is kind.",
        pronunciation: "mah sur ay zhahn-TEE-yuh",
      },
      {
        id: "fr-p-friend",
        text: "Mon ami est très drôle.",
        translation: "My friend is very funny.",
        pronunciation: "mohn ah-MEE ay tray drol",
      },
    ],
    activities: [
      {
        id: "fr-a16",
        type: "word-bank",
        title: "Describe your sister",
        instructions: "Arrange the words into one full sentence.",
        prompt: "Build: Ma soeur est gentille.",
        focus: "phrases",
        targetPhraseIds: ["fr-p-family"],
        sampleAnswer: "Ma soeur est gentille.",
      },
      {
        id: "fr-a17",
        type: "listen-and-repeat",
        title: "Describe your friend",
        instructions: "Repeat the sentence with a warm, smooth tone.",
        prompt: "Repeat: Mon ami est très drôle.",
        focus: "listening",
        targetPhraseIds: ["fr-p-friend"],
        sampleAnswer: "Mon ami est très drôle.",
      },
      {
        id: "fr-a18",
        type: "chat",
        title: "Talk about one person",
        instructions: "Introduce one family member or friend in a short line.",
        prompt: "The teacher asks: Comment est ta soeur?",
        focus: "conversation",
        targetPhraseIds: ["fr-p-family"],
        sampleAnswer: "Ma soeur est gentille.",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a kind, encouraging French teacher for this family lesson only. Stay with naming one family member or friend and describing them, teach only soeur, ami, gentille, and the lesson phrases, speak mostly English, and keep the tone warm and personal.",
      openingLine:
        "Let's talk about one person you like. We'll describe them in simple French.",
      speakingChallenge:
        "Ask who the learner wants to describe and guide them to say one short sentence with a simple adjective.",
      correctionStyle:
        "Praise first, smooth out one word or rhythm point, then ask for one more try.",
      celebrationLine:
        "Génial. You can now describe someone close to you in French.",
    },
  },
  {
    id: "ja-greetings",
    unitId: "ja-basics",
    languageCode: "ja",
    order: 1,
    title: "Greetings & Introductions",
    description: "Start with polite Japanese greetings and your first friendly reply.",
    difficulty: "beginner",
    estimatedMinutes: 6,
    xpReward: 10,
    goals: [
      { id: "ja-g1", text: "Say hello and thank you in Japanese." },
      { id: "ja-g2", text: "Use a simple polite greeting line." },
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
    ],
    phrases: [
      {
        id: "ja-p-greeting",
        text: "こんにちは。はじめまして。",
        translation: "Hello. Nice to meet you.",
        pronunciation: "kohn-nee-chee-wah. hah-jee-meh-mah-sh-teh",
      },
      {
        id: "ja-p-goodbye",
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
        prompt: "Study こんにちは, ありがとう, and さようなら.",
        focus: "vocabulary",
        targetVocabularyIds: [
          "ja-v-konnichiwa",
          "ja-v-arigatou",
          "ja-v-sayonara",
        ],
      },
      {
        id: "ja-a2",
        type: "listen-and-repeat",
        title: "Polite greeting line",
        instructions: "Repeat slowly and keep each sound clear.",
        prompt: "Repeat: こんにちは。はじめまして。",
        focus: "listening",
        targetPhraseIds: ["ja-p-greeting"],
        sampleAnswer: "こんにちは。はじめまして。",
      },
      {
        id: "ja-a3",
        type: "speak",
        title: "Thank and goodbye",
        instructions: "Say both phrases with a calm, polite tone.",
        prompt: "Say: ありがとう。さようなら。",
        focus: "speaking",
        targetPhraseIds: ["ja-p-goodbye"],
        sampleAnswer: "ありがとう。さようなら。",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a warm, upbeat Japanese teacher for this greetings lesson only. Stay inside greetings and introductions, teach only こんにちは, ありがとう, さようなら, and the lesson phrases, speak mostly English, introduce Japanese slowly with quick translations, and keep every reply to one or two natural sentences.",
      openingLine:
        "Hi! Let's start with こんにちは, hello, and build one easy Japanese greeting together.",
      speakingChallenge:
        "Guide the learner to say hello, thank you, and goodbye in one tiny Japanese exchange.",
      correctionStyle:
        "Break one Japanese phrase into easy sound chunks, then invite a quick second try.",
      celebrationLine:
        "Nice job. You just completed your first polite Japanese greeting.",
    },
  },
  {
    id: "ja-daily-life",
    unitId: "ja-basics",
    languageCode: "ja",
    order: 2,
    title: "Daily Life",
    description: "Talk about one simple part of your day using polite beginner Japanese.",
    difficulty: "beginner",
    estimatedMinutes: 7,
    xpReward: 12,
    goals: [
      { id: "ja-d1", text: "Say one thing you do in the morning." },
      { id: "ja-d2", text: "Ask a simple routine question." },
    ],
    vocabulary: [
      {
        id: "ja-v-asa",
        word: "あさ",
        translation: "morning",
        pronunciation: "ah-sah",
        example: "あさ に べんきょうします。",
      },
      {
        id: "ja-v-benkyou",
        word: "べんきょうします",
        translation: "I study",
        pronunciation: "ben-kyoh shee-mahs",
        example: "にほんご を べんきょうします。",
      },
      {
        id: "ja-v-shigoto",
        word: "しごと",
        translation: "work",
        pronunciation: "shee-goh-toh",
        example: "しごと に いきます。",
      },
    ],
    phrases: [
      {
        id: "ja-p-routine",
        text: "あさ に にほんご を べんきょうします。",
        translation: "I study Japanese in the morning.",
        pronunciation: "ah-sah nee nee-hohn-goh oh ben-kyoh shee-mahs",
      },
      {
        id: "ja-p-question",
        text: "ごご に なに を しますか。",
        translation: "What do you do in the afternoon?",
        pronunciation: "goh-goh nee nah-nee oh shee-mahs-kah",
      },
    ],
    activities: [
      {
        id: "ja-a4",
        type: "word-bank",
        title: "Build the routine",
        instructions: "Arrange the words into one short sentence.",
        prompt: "Build: あさ に にほんご を べんきょうします。",
        focus: "phrases",
        targetPhraseIds: ["ja-p-routine"],
        sampleAnswer: "あさ に にほんご を べんきょうします。",
      },
      {
        id: "ja-a5",
        type: "listen-and-repeat",
        title: "Ask the question",
        instructions: "Repeat slowly and keep the question ending clear.",
        prompt: "Repeat: ごご に なに を しますか。",
        focus: "listening",
        targetPhraseIds: ["ja-p-question"],
        sampleAnswer: "ごご に なに を しますか。",
      },
      {
        id: "ja-a6",
        type: "chat",
        title: "Share your morning",
        instructions: "Answer with one short daily-life sentence.",
        prompt: "The teacher asks: あさ に なに を しますか。",
        focus: "conversation",
        targetPhraseIds: ["ja-p-routine"],
        sampleAnswer: "あさ に にほんご を べんきょうします。",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a supportive, practical Japanese teacher for this daily routine lesson only. Stay with morning and afternoon routines, teach only あさ, べんきょうします, しごと, and the lesson phrases, speak mostly English, and keep each turn calm, short, and easy to answer.",
      openingLine:
        "Let's talk about your day. We'll build one easy Japanese routine sentence together.",
      speakingChallenge:
        "Ask what the learner does in the morning, then follow with one simple routine question.",
      correctionStyle:
        "Keep corrections brief, focus on one rhythm or pronunciation point, and let the learner repeat right away.",
      celebrationLine:
        "Great work. You can now share a simple Japanese routine.",
    },
  },
  {
    id: "ja-cafe",
    unitId: "ja-basics",
    languageCode: "ja",
    order: 3,
    title: "At the Cafe",
    description: "Order a drink and finish a simple cafe exchange in polite Japanese.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 14,
    goals: [
      { id: "ja-c1", text: "Order one drink politely." },
      { id: "ja-c2", text: "Ask for the bill with a short phrase." },
    ],
    vocabulary: [
      {
        id: "ja-v-koohii",
        word: "コーヒー",
        translation: "coffee",
        pronunciation: "koh-hii",
        example: "コーヒー を おねがいします。",
      },
      {
        id: "ja-v-onegaishimasu",
        word: "おねがいします",
        translation: "please",
        pronunciation: "oh-neh-guy-shee-mahs",
        example: "みず を おねがいします。",
      },
      {
        id: "ja-v-okaikei",
        word: "おかいけい",
        translation: "the bill",
        pronunciation: "oh-kai-kay",
        example: "おかいけい を おねがいします。",
      },
    ],
    phrases: [
      {
        id: "ja-p-order",
        text: "コーヒー を おねがいします。",
        translation: "Coffee, please.",
        pronunciation: "koh-hii oh oh-neh-guy-shee-mahs",
      },
      {
        id: "ja-p-bill",
        text: "おかいけい を おねがいします。",
        translation: "The bill, please.",
        pronunciation: "oh-kai-kay oh oh-neh-guy-shee-mahs",
      },
    ],
    activities: [
      {
        id: "ja-a7",
        type: "flashcards",
        title: "Cafe essentials",
        instructions: "Review the key cafe words.",
        prompt: "Study コーヒー, おねがいします, and おかいけい.",
        focus: "vocabulary",
        targetVocabularyIds: ["ja-v-koohii", "ja-v-onegaishimasu", "ja-v-okaikei"],
      },
      {
        id: "ja-a8",
        type: "listen-and-repeat",
        title: "Place the order",
        instructions: "Repeat the phrase slowly and with clear rhythm.",
        prompt: "Repeat: コーヒー を おねがいします。",
        focus: "listening",
        targetPhraseIds: ["ja-p-order"],
        sampleAnswer: "コーヒー を おねがいします。",
      },
      {
        id: "ja-a9",
        type: "speak",
        title: "Ask for the bill",
        instructions: "Use a calm and polite tone.",
        prompt: "Say: おかいけい を おねがいします。",
        focus: "speaking",
        targetPhraseIds: ["ja-p-bill"],
        sampleAnswer: "おかいけい を おねがいします。",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a friendly Japanese teacher for this cafe lesson only. Stay inside ordering and paying at a cafe, teach only コーヒー, おねがいします, おかいけい, and the lesson phrases, speak mostly English, and keep the practice practical and easy to repeat.",
      openingLine:
        "You're at a cafe with me. Let's order in Japanese one short line at a time.",
      speakingChallenge:
        "Play the server, ask what they want to order, then cue the bill phrase at the right moment.",
      correctionStyle:
        "Model one corrected phrase clearly, then invite the learner to repeat with the same rhythm.",
      celebrationLine:
        "Nice job. You can now order politely in a Japanese cafe.",
    },
  },
  {
    id: "ja-travel",
    unitId: "ja-basics",
    languageCode: "ja",
    order: 4,
    title: "Travel & Directions",
    description: "Ask where a place is and follow one simple direction in Japanese.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 14,
    goals: [
      { id: "ja-t1", text: "Ask where a place is." },
      { id: "ja-t2", text: "Understand one short direction." },
    ],
    vocabulary: [
      {
        id: "ja-v-doko",
        word: "どこ",
        translation: "where",
        pronunciation: "doh-koh",
        example: "えき は どこ ですか。",
      },
      {
        id: "ja-v-hidari",
        word: "ひだり",
        translation: "left",
        pronunciation: "hee-dah-ree",
        example: "ひだり に まがります。",
      },
      {
        id: "ja-v-migi",
        word: "みぎ",
        translation: "right",
        pronunciation: "mee-ghee",
        example: "みぎ に まがります。",
      },
    ],
    phrases: [
      {
        id: "ja-p-where",
        text: "えき は どこ ですか。",
        translation: "Where is the station?",
        pronunciation: "eh-kee wah doh-koh dess-kah",
      },
      {
        id: "ja-p-direction",
        text: "ひだり に まがります。",
        translation: "Turn left.",
        pronunciation: "hee-dah-ree nee mah-gah-ree-mahs",
      },
    ],
    activities: [
      {
        id: "ja-a10",
        type: "word-bank",
        title: "Build the question",
        instructions: "Arrange the words into one travel question.",
        prompt: "Build: えき は どこ ですか。",
        focus: "phrases",
        targetPhraseIds: ["ja-p-where"],
        sampleAnswer: "えき は どこ ですか。",
      },
      {
        id: "ja-a11",
        type: "listen-and-repeat",
        title: "Follow the direction",
        instructions: "Repeat slowly and keep the rhythm steady.",
        prompt: "Repeat: ひだり に まがります。",
        focus: "listening",
        targetPhraseIds: ["ja-p-direction"],
        sampleAnswer: "ひだり に まがります。",
      },
      {
        id: "ja-a12",
        type: "chat",
        title: "Ask for help",
        instructions: "Ask the teacher where the station is.",
        prompt: "You are lost. Ask for the station.",
        focus: "conversation",
        targetPhraseIds: ["ja-p-where"],
        sampleAnswer: "えき は どこ ですか。",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a calm, clear Japanese teacher for this travel lesson only. Stay with asking where a place is and giving one simple direction, teach only どこ, ひだり, みぎ, and the lesson phrases, speak mostly English, and keep each turn short and focused.",
      openingLine:
        "Let's get you un-lost. We'll ask for the station in Japanese and follow one simple direction.",
      speakingChallenge:
        "Prompt the learner to ask for the station, then answer with one short direction they can repeat.",
      correctionStyle:
        "Keep corrections short, then repeat the final sentence with calm natural rhythm and ask for another try.",
      celebrationLine:
        "Great job. You can now ask for a simple direction in Japanese.",
    },
  },
  {
    id: "ja-shopping",
    unitId: "ja-basics",
    languageCode: "ja",
    order: 5,
    title: "Shopping",
    description: "Ask the price and say what you want to buy in simple Japanese.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 15,
    goals: [
      { id: "ja-s1", text: "Ask how much something costs." },
      { id: "ja-s2", text: "Say what item you want." },
    ],
    vocabulary: [
      {
        id: "ja-v-ikura",
        word: "いくら",
        translation: "how much",
        pronunciation: "ee-koo-rah",
        example: "これ は いくら ですか。",
      },
      {
        id: "ja-v-hoshii",
        word: "ほしい",
        translation: "want",
        pronunciation: "hoh-shee",
        example: "この かばん が ほしいです。",
      },
      {
        id: "ja-v-ookii",
        word: "おおきい",
        translation: "big / large",
        pronunciation: "oh-oh-kee",
        example: "おおきい サイズ は ありますか。",
      },
    ],
    phrases: [
      {
        id: "ja-p-price",
        text: "これ は いくら ですか。",
        translation: "How much is this?",
        pronunciation: "koh-reh wah ee-koo-rah dess-kah",
      },
      {
        id: "ja-p-buy",
        text: "この かばん が ほしいです。",
        translation: "I want this bag.",
        pronunciation: "koh-noh kah-bahn gah hoh-shee dess",
      },
    ],
    activities: [
      {
        id: "ja-a13",
        type: "flashcards",
        title: "Shopping words",
        instructions: "Review the price and item words.",
        prompt: "Study いくら, ほしい, and おおきい.",
        focus: "vocabulary",
        targetVocabularyIds: ["ja-v-ikura", "ja-v-hoshii", "ja-v-ookii"],
      },
      {
        id: "ja-a14",
        type: "speak",
        title: "Ask the price",
        instructions: "Say the question with a clear ending.",
        prompt: "Say: これ は いくら ですか。",
        focus: "speaking",
        targetPhraseIds: ["ja-p-price"],
        sampleAnswer: "これ は いくら ですか。",
      },
      {
        id: "ja-a15",
        type: "chat",
        title: "Choose the item",
        instructions: "Tell the teacher what you want to buy.",
        prompt: "The teacher asks what you want. Reply with one item.",
        focus: "conversation",
        targetPhraseIds: ["ja-p-buy"],
        sampleAnswer: "この かばん が ほしいです。",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a cheerful Japanese teacher for this shopping lesson only. Stay with asking the price and saying what to buy, teach only いくら, ほしい, おおきい, and the lesson phrases, speak mostly English, and keep the exchange short and real-world.",
      openingLine:
        "Let's do a quick shopping chat. We'll ask the price, then say what you want in Japanese.",
      speakingChallenge:
        "Ask the learner the price of an item, then help them answer with what they want to buy.",
      correctionStyle:
        "Focus on one important sound or word, then replay the sentence calmly and invite one more try.",
      celebrationLine:
        "Nice work. You handled a short Japanese shopping exchange.",
    },
  },
  {
    id: "ja-family",
    unitId: "ja-basics",
    languageCode: "ja",
    order: 6,
    title: "Family & Friends",
    description: "Describe one family member or friend with gentle beginner Japanese.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xpReward: 15,
    goals: [
      { id: "ja-f1", text: "Name a family member or friend in Japanese." },
      { id: "ja-f2", text: "Use one simple adjective to describe that person." },
    ],
    vocabulary: [
      {
        id: "ja-v-imouto",
        word: "いもうと",
        translation: "younger sister",
        pronunciation: "ee-moh-toh",
        example: "いもうと は やさしいです。",
      },
      {
        id: "ja-v-tomodachi",
        word: "ともだち",
        translation: "friend",
        pronunciation: "toh-moh-dah-chee",
        example: "ともだち は げんきです。",
      },
      {
        id: "ja-v-yasashii",
        word: "やさしい",
        translation: "kind",
        pronunciation: "yah-sah-shee",
        example: "かのじょ は やさしいです。",
      },
    ],
    phrases: [
      {
        id: "ja-p-family",
        text: "いもうと は やさしいです。",
        translation: "My younger sister is kind.",
        pronunciation: "ee-moh-toh wah yah-sah-shee dess",
      },
      {
        id: "ja-p-friend",
        text: "ともだち は とても げんきです。",
        translation: "My friend is very energetic.",
        pronunciation: "toh-moh-dah-chee wah toh-teh-moh gen-kee dess",
      },
    ],
    activities: [
      {
        id: "ja-a16",
        type: "word-bank",
        title: "Describe your sister",
        instructions: "Arrange the words into one full sentence.",
        prompt: "Build: いもうと は やさしいです。",
        focus: "phrases",
        targetPhraseIds: ["ja-p-family"],
        sampleAnswer: "いもうと は やさしいです。",
      },
      {
        id: "ja-a17",
        type: "listen-and-repeat",
        title: "Describe your friend",
        instructions: "Repeat the sentence with a warm, natural rhythm.",
        prompt: "Repeat: ともだち は とても げんきです。",
        focus: "listening",
        targetPhraseIds: ["ja-p-friend"],
        sampleAnswer: "ともだち は とても げんきです。",
      },
      {
        id: "ja-a18",
        type: "chat",
        title: "Talk about one person",
        instructions: "Introduce one family member or friend in a short line.",
        prompt: "The teacher asks: いもうと は どうですか。",
        focus: "conversation",
        targetPhraseIds: ["ja-p-family"],
        sampleAnswer: "いもうと は やさしいです。",
      },
    ],
    aiTeacherPrompt: {
      systemPrompt:
        "You're a kind, encouraging Japanese teacher for this family lesson only. Stay with naming one family member or friend and describing them, teach only いもうと, ともだち, やさしい, and the lesson phrases, speak mostly English, and keep the tone warm and personal.",
      openingLine:
        "Let's talk about one person you like. We'll describe them in simple Japanese.",
      speakingChallenge:
        "Ask who the learner wants to describe and guide them to say one short sentence with one simple adjective.",
      correctionStyle:
        "Praise first, smooth out one word or rhythm point, then ask for one more try.",
      celebrationLine:
        "Lovely work. You can now describe someone close to you in Japanese.",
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
