// =====================================================
//  SAYT MAZMUNI — shu faylni tahrirlab so'z, dars va
//  test savollarini qo'shishingiz mumkin.
//  Har bir matn uch tilda: uz (o'zbek), ru (rus), en (ingliz).
// =====================================================

const LEVELS = {
  beginner: "Beginner (A1)",
  elementary: "Elementary (A2)",
  intermediate: "Intermediate (B1)"
};

// ---------- LUG'AT: [so'z, o'zbekcha, ruscha, misol gap] ----------
const WORDS = {
  beginner: [
    ["apple", "olma", "яблоко", "I eat an apple every day."],
    ["book", "kitob", "книга", "This is my English book."],
    ["family", "oila", "семья", "My family is big."],
    ["friend", "do'st", "друг", "She is my best friend."],
    ["house", "uy", "дом", "We live in a small house."],
    ["water", "suv", "вода", "Can I have some water, please?"],
    ["teacher", "o'qituvchi", "учитель", "Our teacher is very kind."],
    ["morning", "ertalab", "утро", "I get up early in the morning."],
    ["happy", "baxtli, xursand", "счастливый", "I am happy today."],
    ["big", "katta", "большой", "Tashkent is a big city."],
    ["small", "kichik", "маленький", "My cat is small."],
    ["eat", "yemoq", "есть, кушать", "We eat breakfast at 8."]
  ],
  elementary: [
    ["weather", "ob-havo", "погода", "The weather is nice today."],
    ["journey", "sayohat, yo'l", "поездка, путешествие", "The journey took three hours."],
    ["borrow", "qarzga olmoq", "брать взаймы", "Can I borrow your pen?"],
    ["expensive", "qimmat", "дорогой", "This phone is too expensive."],
    ["cheap", "arzon", "дешёвый", "The bus is cheaper than a taxi."],
    ["remember", "eslamoq", "помнить", "I can't remember his name."],
    ["forget", "unutmoq", "забывать", "Don't forget your homework!"],
    ["neighbour", "qo'shni", "сосед", "Our neighbour has a dog."],
    ["healthy", "sog'lom", "здоровый, полезный", "Vegetables are healthy."],
    ["invite", "taklif qilmoq", "приглашать", "I invited my friends to dinner."],
    ["arrive", "yetib kelmoq", "прибывать", "The train arrives at 6 pm."],
    ["quiet", "tinch, jim", "тихий", "The library is very quiet."]
  ],
  intermediate: [
    ["achieve", "erishmoq", "достигать", "She achieved her goal."],
    ["avoid", "qochmoq, chetlab o'tmoq", "избегать", "Try to avoid fast food."],
    ["confident", "o'ziga ishongan", "уверенный в себе", "He feels confident before exams."],
    ["opportunity", "imkoniyat", "возможность", "This job is a great opportunity."],
    ["improve", "yaxshilamoq", "улучшать", "I want to improve my English."],
    ["require", "talab qilmoq", "требовать", "This job requires experience."],
    ["although", "garchi ... bo'lsa ham", "хотя", "Although it rained, we went out."],
    ["decrease", "kamaymoq", "уменьшаться", "Prices decreased last month."],
    ["essential", "juda zarur", "необходимый", "Water is essential for life."],
    ["persuade", "ishontirmoq, ko'ndirmoq", "убеждать, уговаривать", "She persuaded me to come."],
    ["reliable", "ishonchli", "надёжный", "He is a reliable friend."],
    ["suggest", "taklif qilmoq, maslahat bermoq", "предлагать, советовать", "I suggest taking a taxi."]
  ]
};

// ---------- GRAMMATIKA ----------
// text: { uz, ru, en }   examples: [inglizcha, o'zbekcha, ruscha]
const LESSONS = {
  beginner: [
    {
      title: "To be: am / is / are",
      text: {
        uz: "<b>I</b> bilan <b>am</b>, <b>he / she / it</b> bilan <b>is</b>, <b>you / we / they</b> bilan <b>are</b> ishlatiladi.",
        ru: "С <b>I</b> используется <b>am</b>, с <b>he / she / it</b> — <b>is</b>, с <b>you / we / they</b> — <b>are</b>.",
        en: "Use <b>am</b> with <b>I</b>, <b>is</b> with <b>he / she / it</b>, and <b>are</b> with <b>you / we / they</b>."
      },
      examples: [
        ["I am a student.", "Men talabaman.", "Я студент."],
        ["She is at home.", "U uyda.", "Она дома."],
        ["They are my friends.", "Ular mening do'stlarim.", "Они мои друзья."]
      ]
    },
    {
      title: "a / an",
      text: {
        uz: "Undosh tovush bilan boshlanadigan so'zdan oldin <b>a</b>, unli tovushdan oldin <b>an</b>.",
        ru: "Перед словом, которое начинается с согласного звука, ставится <b>a</b>, перед гласным звуком — <b>an</b>.",
        en: "Use <b>a</b> before a consonant sound and <b>an</b> before a vowel sound."
      },
      examples: [
        ["a book, a car", "kitob, mashina", "книга, машина"],
        ["an apple, an hour", "olma, soat (h o'qilmaydi)", "яблоко, час (h не читается)"]
      ]
    },
    {
      title: "Present Simple",
      text: {
        uz: "Odatiy ishlar uchun. <b>he / she / it</b> bilan fe'lga <b>-s</b> qo'shiladi. Inkor: <b>don't / doesn't</b>.",
        ru: "Для привычных, регулярных действий. С <b>he / she / it</b> к глаголу добавляется <b>-s</b>. Отрицание: <b>don't / doesn't</b>.",
        en: "For habits and routines. Add <b>-s</b> to the verb with <b>he / she / it</b>. Negative: <b>don't / doesn't</b>."
      },
      examples: [
        ["I play football on Sundays.", "Yakshanba kunlari futbol o'ynayman.", "По воскресеньям я играю в футбол."],
        ["She works in a bank.", "U bankda ishlaydi.", "Она работает в банке."],
        ["He doesn't like coffee.", "U qahvani yoqtirmaydi.", "Он не любит кофе."]
      ]
    },
    {
      title: "Have got / has got",
      text: {
        uz: "Egalikni bildiradi. <b>he / she / it</b> bilan <b>has got</b>.",
        ru: "Выражает принадлежность («у меня есть»). С <b>he / she / it</b> — <b>has got</b>.",
        en: "Talks about things you own or have. Use <b>has got</b> with <b>he / she / it</b>."
      },
      examples: [
        ["I have got a brother.", "Mening akam (ukam) bor.", "У меня есть брат."],
        ["She has got blue eyes.", "Uning ko'zlari ko'k.", "У неё голубые глаза."]
      ]
    }
  ],
  elementary: [
    {
      title: "Past Simple",
      text: {
        uz: "O'tgan zamondagi tugagan ishlar. To'g'ri fe'llarga <b>-ed</b>, noto'g'ri fe'llar yodlanadi (go → went). Inkor va savol: <b>did / didn't</b>.",
        ru: "Завершённые действия в прошлом. К правильным глаголам добавляется <b>-ed</b>, неправильные нужно запомнить (go → went). Отрицание и вопрос: <b>did / didn't</b>.",
        en: "Finished actions in the past. Add <b>-ed</b> to regular verbs; learn irregular ones (go → went). Negative and questions: <b>did / didn't</b>."
      },
      examples: [
        ["I watched a film yesterday.", "Kecha film ko'rdim.", "Вчера я смотрел фильм."],
        ["We went to Samarkand.", "Biz Samarqandga bordik.", "Мы ездили в Самарканд."],
        ["Did you call him?", "Unga qo'ng'iroq qildingmi?", "Ты ему позвонил?"]
      ]
    },
    {
      title: "Present Continuous",
      text: {
        uz: "Hozir bo'layotgan ish: <b>am / is / are + fe'l-ing</b>.",
        ru: "Действие, которое происходит сейчас: <b>am / is / are + глагол-ing</b>.",
        en: "An action happening now: <b>am / is / are + verb-ing</b>."
      },
      examples: [
        ["I am reading now.", "Hozir o'qiyapman.", "Сейчас я читаю."],
        ["They are playing outside.", "Ular tashqarida o'ynashyapti.", "Они играют на улице."]
      ]
    },
    {
      title: "Comparatives: -er / more",
      text: {
        uz: "Qisqa sifatlarga <b>-er</b>, uzun sifatlardan oldin <b>more</b>. Keyin <b>than</b>.",
        ru: "К коротким прилагательным добавляется <b>-er</b>, перед длинными ставится <b>more</b>. Затем <b>than</b> («чем»).",
        en: "Add <b>-er</b> to short adjectives and put <b>more</b> before long ones. Then use <b>than</b>."
      },
      examples: [
        ["My brother is taller than me.", "Akam mendan baland.", "Мой брат выше меня."],
        ["This book is more interesting than that one.", "Bu kitob unisidan qiziqroq.", "Эта книга интереснее той."]
      ]
    },
    {
      title: "Going to",
      text: {
        uz: "Oldindan rejalashtirilgan ishlar: <b>am / is / are going to + fe'l</b>.",
        ru: "Запланированные действия: <b>am / is / are going to + глагол</b>.",
        en: "Plans made before now: <b>am / is / are going to + verb</b>."
      },
      examples: [
        ["I am going to visit my grandma.", "Buvimnikiga bormoqchiman.", "Я собираюсь навестить бабушку."],
        ["It's going to rain.", "Yomg'ir yog'adiganga o'xshaydi.", "Похоже, будет дождь."]
      ]
    }
  ],
  intermediate: [
    {
      title: "Present Perfect",
      text: {
        uz: "Natijasi hozirga bog'liq ish yoki tajriba: <b>have / has + V3</b>. <b>ever, never, already, yet, just</b> bilan ko'p ishlatiladi.",
        ru: "Действие, результат которого важен сейчас, или жизненный опыт: <b>have / has + V3</b>. Часто с <b>ever, never, already, yet, just</b>.",
        en: "An action with a result now, or life experience: <b>have / has + V3</b>. Often used with <b>ever, never, already, yet, just</b>."
      },
      examples: [
        ["I have never been to London.", "Men hech qachon Londonda bo'lmaganman.", "Я никогда не был в Лондоне."],
        ["She has just finished her work.", "U hozirgina ishini tugatdi.", "Она только что закончила работу."]
      ]
    },
    {
      title: "First Conditional",
      text: {
        uz: "Real shart: <b>If + Present Simple, will + fe'l</b>.",
        ru: "Реальное условие: <b>If + Present Simple, will + глагол</b>.",
        en: "A real possibility: <b>If + Present Simple, will + verb</b>."
      },
      examples: [
        ["If it rains, we will stay at home.", "Yomg'ir yog'sa, uyda qolamiz.", "Если пойдёт дождь, мы останемся дома."],
        ["If you study, you will pass.", "O'qisang, o'tasan.", "Если будешь учиться, сдашь."]
      ]
    },
    {
      title: "Second Conditional",
      text: {
        uz: "Xayoliy shart: <b>If + Past Simple, would + fe'l</b>.",
        ru: "Нереальное, воображаемое условие: <b>If + Past Simple, would + глагол</b>.",
        en: "An imaginary situation: <b>If + Past Simple, would + verb</b>."
      },
      examples: [
        ["If I had money, I would travel.", "Pulim bo'lsa, sayohat qilardim.", "Если бы у меня были деньги, я бы путешествовал."],
        ["If I were you, I would apologise.", "Sening o'rningda bo'lsam, kechirim so'rardim.", "На твоём месте я бы извинился."]
      ]
    },
    {
      title: "Passive Voice",
      text: {
        uz: "Ishni kim qilgani muhim bo'lmaganda: <b>be + V3</b>.",
        ru: "Когда неважно, кто совершил действие: <b>be + V3</b>.",
        en: "When who did the action is not important: <b>be + V3</b>."
      },
      examples: [
        ["English is spoken all over the world.", "Ingliz tilida butun dunyoda gaplashiladi.", "На английском говорят во всём мире."],
        ["The house was built in 1990.", "Uy 1990-yilda qurilgan.", "Дом был построен в 1990 году."]
      ]
    }
  ]
};

// ---------- TEST ----------
// [savol, [variantlar], to'g'ri javob indeksi, izoh {uz, ru, en}]
// Savol oddiy matn (inglizcha) yoki { uz, ru, en } bo'lishi mumkin.
const QUIZ = {
  beginner: [
    ["She ___ a teacher.", ["am", "is", "are"], 1,
      { uz: "she bilan is.", ru: "С she используется is.", en: "Use is with she." }],
    ["I have ___ orange.", ["a", "an", "—"], 1,
      { uz: "orange unli tovush bilan boshlanadi → an.", ru: "orange начинается с гласного звука → an.", en: "orange starts with a vowel sound → an." }],
    ["They ___ from Uzbekistan.", ["is", "am", "are"], 2,
      { uz: "they bilan are.", ru: "С they используется are.", en: "Use are with they." }],
    ["He ___ football every day.", ["play", "plays", "playing"], 1,
      { uz: "he bilan Present Simple'da -s.", ru: "С he в Present Simple добавляется -s.", en: "With he, Present Simple adds -s." }],
    [{ uz: "\"olma\" inglizchada:", ru: "«яблоко» по-английски:", en: "Which word means \"olma / яблоко\"?" }, ["apple", "orange", "bread"], 0,
      { uz: "apple — olma.", ru: "apple — яблоко.", en: "apple = olma / яблоко." }],
    ["I ___ like fish.", ["doesn't", "don't", "isn't"], 1,
      { uz: "I bilan don't.", ru: "С I используется don't.", en: "Use don't with I." }],
    ["She ___ got a cat.", ["have", "has", "is"], 1,
      { uz: "she bilan has got.", ru: "С she — has got.", en: "Use has got with she." }],
    [{ uz: "\"do'st\" inglizchada:", ru: "«друг» по-английски:", en: "Which word means \"do'st / друг\"?" }, ["family", "teacher", "friend"], 2,
      { uz: "friend — do'st.", ru: "friend — друг.", en: "friend = do'st / друг." }],
    ["We ___ students.", ["are", "is", "am"], 0,
      { uz: "we bilan are.", ru: "С we используется are.", en: "Use are with we." }],
    [{ uz: "\"big\" so'zining teskarisi:", ru: "Антоним слова «big»:", en: "The opposite of \"big\":" }, ["happy", "small", "big"], 1,
      { uz: "big ↔ small.", ru: "big ↔ small.", en: "big ↔ small." }]
  ],
  elementary: [
    ["I ___ to school yesterday.", ["go", "went", "goes"], 1,
      { uz: "yesterday → Past Simple: went.", ru: "yesterday → Past Simple: went.", en: "yesterday → Past Simple: went." }],
    ["Look! The baby ___.", ["sleeps", "is sleeping", "slept"], 1,
      { uz: "Look! → hozir bo'layotgan ish.", ru: "Look! → действие происходит сейчас.", en: "Look! → it is happening now." }],
    ["My car is ___ than yours.", ["fast", "faster", "more fast"], 1,
      { uz: "qisqa sifat → -er.", ru: "короткое прилагательное → -er.", en: "short adjective → -er." }],
    ["___ you see the film?", ["Did", "Do", "Were"], 0,
      { uz: "O'tgan zamon savoli: Did.", ru: "Вопрос в прошедшем времени: Did.", en: "Past Simple question: Did." }],
    ["I'm ___ visit my aunt tomorrow.", ["go to", "going to", "will"], 1,
      { uz: "Reja: going to.", ru: "План: going to.", en: "A plan: going to." }],
    ["This bag is ___ than that one.", ["expensiver", "more expensive", "most expensive"], 1,
      { uz: "uzun sifat → more.", ru: "длинное прилагательное → more.", en: "long adjective → more." }],
    [{ uz: "\"qarzga olmoq\" inglizchada:", ru: "«брать взаймы» по-английски:", en: "Which word means \"qarzga olmoq / брать взаймы\"?" }, ["borrow", "invite", "arrive"], 0,
      { uz: "borrow — qarzga olmoq.", ru: "borrow — брать взаймы.", en: "borrow = qarzga olmoq / брать взаймы." }],
    ["She didn't ___ the answer.", ["knew", "know", "knows"], 1,
      { uz: "didn't dan keyin fe'lning asosiy shakli.", ru: "После didn't — начальная форма глагола.", en: "After didn't, use the base form of the verb." }],
    [{ uz: "\"cheap\" so'zining teskarisi:", ru: "Антоним слова «cheap»:", en: "The opposite of \"cheap\":" }, ["quiet", "healthy", "expensive"], 2,
      { uz: "cheap ↔ expensive.", ru: "cheap ↔ expensive.", en: "cheap ↔ expensive." }],
    ["They ___ TV right now.", ["watch", "are watching", "watched"], 1,
      { uz: "right now → Present Continuous.", ru: "right now → Present Continuous.", en: "right now → Present Continuous." }]
  ],
  intermediate: [
    ["I have ___ been to Paris.", ["ever", "never", "yet"], 1,
      { uz: "Tasdiq gapda: I have never been...", ru: "В утвердительном предложении: I have never been...", en: "In a statement: I have never been..." }],
    ["If it ___, we will stay home.", ["rains", "will rain", "rained"], 0,
      { uz: "First conditional: If + Present Simple.", ru: "First conditional: If + Present Simple.", en: "First conditional: If + Present Simple." }],
    ["If I ___ rich, I would buy a house.", ["am", "were", "will be"], 1,
      { uz: "Second conditional: If I were...", ru: "Second conditional: If I were...", en: "Second conditional: If I were..." }],
    ["The letter ___ yesterday.", ["sent", "was sent", "has sent"], 1,
      { uz: "Passive, o'tgan zamon: was sent.", ru: "Пассив в прошедшем времени: was sent.", en: "Passive, past: was sent." }],
    ["She has ___ finished.", ["just", "yet", "ago"], 0,
      { uz: "has just finished — hozirgina.", ru: "has just finished — только что.", en: "has just finished = a moment ago." }],
    [{ uz: "\"imkoniyat\" inglizchada:", ru: "«возможность» по-английски:", en: "Which word means \"imkoniyat / возможность\"?" }, ["opportunity", "achievement", "requirement"], 0,
      { uz: "opportunity — imkoniyat.", ru: "opportunity — возможность.", en: "opportunity = imkoniyat / возможность." }],
    ["___ it was cold, we went swimming.", ["Because", "Although", "So"], 1,
      { uz: "Qarama-qarshilik: Although.", ru: "Противопоставление: Although («хотя»).", en: "Contrast: Although." }],
    ["English ___ in many countries.", ["speaks", "is spoken", "spoke"], 1,
      { uz: "Passive: is spoken.", ru: "Пассив: is spoken.", en: "Passive: is spoken." }],
    ["I suggest ___ a taxi.", ["take", "to take", "taking"], 2,
      { uz: "suggest + -ing.", ru: "suggest + -ing.", en: "suggest + -ing." }],
    ["Have you finished ___?", ["already", "yet", "just"], 1,
      { uz: "Savolda oxirida: yet.", ru: "В вопросе в конце: yet.", en: "At the end of a question: yet." }]
  ]
};
