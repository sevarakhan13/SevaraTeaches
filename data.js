// =====================================================
//  SAYT MAZMUNI — shu faylni tahrirlab so'z, dars va
//  test savollarini qo'shishingiz mumkin.
// =====================================================

const LEVELS = {
  beginner: "Beginner (A1)",
  elementary: "Elementary (A2)",
  intermediate: "Intermediate (B1)"
};

// ---------- LUG'AT: [so'z, tarjima, misol gap] ----------
const WORDS = {
  beginner: [
    ["apple", "olma", "I eat an apple every day."],
    ["book", "kitob", "This is my English book."],
    ["family", "oila", "My family is big."],
    ["friend", "do'st", "She is my best friend."],
    ["house", "uy", "We live in a small house."],
    ["water", "suv", "Can I have some water, please?"],
    ["teacher", "o'qituvchi", "Our teacher is very kind."],
    ["morning", "ertalab", "I get up early in the morning."],
    ["happy", "baxtli, xursand", "I am happy today."],
    ["big", "katta", "Tashkent is a big city."],
    ["small", "kichik", "My cat is small."],
    ["eat", "yemoq", "We eat breakfast at 8."]
  ],
  elementary: [
    ["weather", "ob-havo", "The weather is nice today."],
    ["journey", "sayohat, yo'l", "The journey took three hours."],
    ["borrow", "qarzga olmoq", "Can I borrow your pen?"],
    ["expensive", "qimmat", "This phone is too expensive."],
    ["cheap", "arzon", "The bus is cheaper than a taxi."],
    ["remember", "eslamoq", "I can't remember his name."],
    ["forget", "unutmoq", "Don't forget your homework!"],
    ["neighbour", "qo'shni", "Our neighbour has a dog."],
    ["healthy", "sog'lom", "Vegetables are healthy."],
    ["invite", "taklif qilmoq", "I invited my friends to dinner."],
    ["arrive", "yetib kelmoq", "The train arrives at 6 pm."],
    ["quiet", "tinch, jim", "The library is very quiet."]
  ],
  intermediate: [
    ["achieve", "erishmoq", "She achieved her goal."],
    ["avoid", "qochmoq, chetlab o'tmoq", "Try to avoid fast food."],
    ["confident", "o'ziga ishongan", "He feels confident before exams."],
    ["opportunity", "imkoniyat", "This job is a great opportunity."],
    ["improve", "yaxshilamoq", "I want to improve my English."],
    ["require", "talab qilmoq", "This job requires experience."],
    ["although", "garchi ... bo'lsa ham", "Although it rained, we went out."],
    ["decrease", "kamaymoq", "Prices decreased last month."],
    ["essential", "juda zarur", "Water is essential for life."],
    ["persuade", "ishontirmoq, ko'ndirmoq", "She persuaded me to come."],
    ["reliable", "ishonchli", "He is a reliable friend."],
    ["suggest", "taklif qilmoq, maslahat bermoq", "I suggest taking a taxi."]
  ]
};

// ---------- GRAMMATIKA ----------
// examples: [inglizcha, o'zbekcha]
const LESSONS = {
  beginner: [
    {
      title: "To be: am / is / are",
      text: "<b>I</b> bilan <b>am</b>, <b>he / she / it</b> bilan <b>is</b>, <b>you / we / they</b> bilan <b>are</b> ishlatiladi.",
      examples: [["I am a student.", "Men talabaman."], ["She is at home.", "U uyda."], ["They are my friends.", "Ular mening do'stlarim."]]
    },
    {
      title: "a / an",
      text: "Undosh tovush bilan boshlanadigan so'zdan oldin <b>a</b>, unli tovushdan oldin <b>an</b>.",
      examples: [["a book, a car", "kitob, mashina"], ["an apple, an hour", "olma, soat (h o'qilmaydi)"]]
    },
    {
      title: "Present Simple",
      text: "Odatiy ishlar uchun. <b>he / she / it</b> bilan fe'lga <b>-s</b> qo'shiladi. Inkor: <b>don't / doesn't</b>.",
      examples: [["I play football on Sundays.", "Yakshanba kunlari futbol o'ynayman."], ["She works in a bank.", "U bankda ishlaydi."], ["He doesn't like coffee.", "U qahvani yoqtirmaydi."]]
    },
    {
      title: "Have got / has got",
      text: "Egalikni bildiradi. <b>he / she / it</b> bilan <b>has got</b>.",
      examples: [["I have got a brother.", "Mening akam (ukam) bor."], ["She has got blue eyes.", "Uning ko'zlari ko'k."]]
    }
  ],
  elementary: [
    {
      title: "Past Simple",
      text: "O'tgan zamondagi tugagan ishlar. To'g'ri fe'llarga <b>-ed</b>, noto'g'ri fe'llar yodlanadi (go → went). Inkor va savol: <b>did / didn't</b>.",
      examples: [["I watched a film yesterday.", "Kecha film ko'rdim."], ["We went to Samarkand.", "Biz Samarqandga bordik."], ["Did you call him?", "Unga qo'ng'iroq qildingmi?"]]
    },
    {
      title: "Present Continuous",
      text: "Hozir bo'layotgan ish: <b>am / is / are + fe'l-ing</b>.",
      examples: [["I am reading now.", "Hozir o'qiyapman."], ["They are playing outside.", "Ular tashqarida o'ynashyapti."]]
    },
    {
      title: "Comparatives: -er / more",
      text: "Qisqa sifatlarga <b>-er</b>, uzun sifatlardan oldin <b>more</b>. Keyin <b>than</b>.",
      examples: [["My brother is taller than me.", "Akam mendan baland."], ["This book is more interesting than that one.", "Bu kitob unisidan qiziqroq."]]
    },
    {
      title: "Going to",
      text: "Oldindan rejalashtirilgan ishlar: <b>am / is / are going to + fe'l</b>.",
      examples: [["I am going to visit my grandma.", "Buvimnikiga bormoqchiman."], ["It's going to rain.", "Yomg'ir yog'adiganga o'xshaydi."]]
    }
  ],
  intermediate: [
    {
      title: "Present Perfect",
      text: "Natijasi hozirga bog'liq ish yoki tajriba: <b>have / has + V3</b>. <b>ever, never, already, yet, just</b> bilan ko'p ishlatiladi.",
      examples: [["I have never been to London.", "Men hech qachon Londonda bo'lmaganman."], ["She has just finished her work.", "U hozirgina ishini tugatdi."]]
    },
    {
      title: "First Conditional",
      text: "Real shart: <b>If + Present Simple, will + fe'l</b>.",
      examples: [["If it rains, we will stay at home.", "Yomg'ir yog'sa, uyda qolamiz."], ["If you study, you will pass.", "O'qisang, o'tasan."]]
    },
    {
      title: "Second Conditional",
      text: "Xayoliy shart: <b>If + Past Simple, would + fe'l</b>.",
      examples: [["If I had money, I would travel.", "Pulim bo'lsa, sayohat qilardim."], ["If I were you, I would apologise.", "Sening o'rningda bo'lsam, kechirim so'rardim."]]
    },
    {
      title: "Passive Voice",
      text: "Ishni kim qilgani muhim bo'lmaganda: <b>be + V3</b>.",
      examples: [["English is spoken all over the world.", "Ingliz tilida butun dunyoda gaplashiladi."], ["The house was built in 1990.", "Uy 1990-yilda qurilgan."]]
    }
  ]
};

// ---------- TEST: [savol, [variantlar], to'g'ri javob indeksi, izoh] ----------
const QUIZ = {
  beginner: [
    ["She ___ a teacher.", ["am", "is", "are"], 1, "she bilan is."],
    ["I have ___ orange.", ["a", "an", "—"], 1, "orange unli tovush bilan boshlanadi → an."],
    ["They ___ from Uzbekistan.", ["is", "am", "are"], 2, "they bilan are."],
    ["He ___ football every day.", ["play", "plays", "playing"], 1, "he bilan Present Simple'da -s."],
    ["\"olma\" inglizchada:", ["apple", "orange", "bread"], 0, "apple — olma."],
    ["I ___ like fish.", ["doesn't", "don't", "isn't"], 1, "I bilan don't."],
    ["She ___ got a cat.", ["have", "has", "is"], 1, "she bilan has got."],
    ["\"do'st\" inglizchada:", ["family", "teacher", "friend"], 2, "friend — do'st."],
    ["We ___ students.", ["are", "is", "am"], 0, "we bilan are."],
    ["\"katta\" so'zining teskarisi:", ["happy", "small", "big"], 1, "big ↔ small."]
  ],
  elementary: [
    ["I ___ to school yesterday.", ["go", "went", "goes"], 1, "yesterday → Past Simple: went."],
    ["Look! The baby ___.", ["sleeps", "is sleeping", "slept"], 1, "Look! → hozir bo'layotgan ish."],
    ["My car is ___ than yours.", ["fast", "faster", "more fast"], 1, "qisqa sifat → -er."],
    ["___ you see the film?", ["Did", "Do", "Were"], 0, "O'tgan zamon savoli: Did."],
    ["I'm ___ visit my aunt tomorrow.", ["go to", "going to", "will"], 1, "Reja: going to."],
    ["This bag is ___ than that one.", ["expensiver", "more expensive", "most expensive"], 1, "uzun sifat → more."],
    ["\"qarzga olmoq\" inglizchada:", ["borrow", "invite", "arrive"], 0, "borrow — qarzga olmoq."],
    ["She didn't ___ the answer.", ["knew", "know", "knows"], 1, "didn't dan keyin fe'lning asosiy shakli."],
    ["\"cheap\" so'zining teskarisi:", ["quiet", "healthy", "expensive"], 2, "cheap ↔ expensive."],
    ["They ___ TV right now.", ["watch", "are watching", "watched"], 1, "right now → Present Continuous."]
  ],
  intermediate: [
    ["I have ___ been to Paris.", ["ever", "never", "yet"], 1, "Tasdiq gapda: I have never been..."],
    ["If it ___, we will stay home.", ["rains", "will rain", "rained"], 0, "First conditional: If + Present Simple."],
    ["If I ___ rich, I would buy a house.", ["am", "were", "will be"], 1, "Second conditional: If I were..."],
    ["The letter ___ yesterday.", ["sent", "was sent", "has sent"], 1, "Passive, o'tgan zamon: was sent."],
    ["She has ___ finished.", ["just", "yet", "ago"], 0, "has just finished — hozirgina."],
    ["\"imkoniyat\" inglizchada:", ["opportunity", "achievement", "requirement"], 0, "opportunity — imkoniyat."],
    ["___ it was cold, we went swimming.", ["Because", "Although", "So"], 1, "Qarama-qarshilik: Although."],
    ["English ___ in many countries.", ["speaks", "is spoken", "spoke"], 1, "Passive: is spoken."],
    ["I suggest ___ a taxi.", ["take", "to take", "taking"], 2, "suggest + -ing."],
    ["Have you finished ___?", ["already", "yet", "just"], 1, "Savolda oxirida: yet."]
  ]
};
