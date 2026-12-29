// =====================================================
//  INTERFEYS MATNLARI — o'zbek, ingliz, rus
// =====================================================

const LANGS = { uz: "O'zbek", en: "English", ru: "Русский" };

const UI = {
  uz: {
    nav_home: "Bosh sahifa", nav_words: "Lug'at", nav_grammar: "Grammatika", nav_quiz: "Test",
    hero_title: "Ingliz tilini har kuni bir oz o'rganamiz",
    hero_sub: "So'zlarni yodlang, grammatikani tushuning, o'zingizni test bilan tekshiring.",
    level_label: "Darajangiz:",
    card_words: "Kartochkalar, tarjima va talaffuz",
    card_grammar: "Qisqa qoidalar va misollar",
    card_quiz: "10 ta savol, natija darhol",
    words_hint: "Kartochkani bosing — tarjimasi chiqadi. 🔊 tugmasi so'zni o'qib beradi.",
    prev: "← Oldingi", listen: "🔊 Tinglash", know: "✓ Bilaman", unknow: "↺ Qayta o'rganish", next: "Keyingi →",
    all_words: "Barcha so'zlar",
    footer: "© Sevara Teaches · Ingliz tili o'quvchilari uchun",
    learned: (k, t) => `${k} / ${t} so'z o'rganildi`,
    best_score: (b) => `eng yaxshi test natijasi: ${b} / 10`,
    question: (i, n) => `Savol ${i} / ${n}`,
    correct_cnt: (s) => `To'g'ri: ${s}`,
    right: "✅ To'g'ri!", wrong: "❌ Noto'g'ri.",
    next_q: "Keyingi savol →", see_result: "Natijani ko'rish",
    best: (b, n) => `Eng yaxshi natijangiz: ${b} / ${n}`,
    again: "Qaytadan boshlash",
    msgs: ["Grammatika bo'limini yana bir ko'rib chiqing 📘", "Yomon emas, davom eting! 💪", "Juda yaxshi! 👏", "Ajoyib! 🌟"]
  },
  en: {
    nav_home: "Home", nav_words: "Vocabulary", nav_grammar: "Grammar", nav_quiz: "Quiz",
    hero_title: "Learn a little English every day",
    hero_sub: "Memorise words, understand grammar and test yourself.",
    level_label: "Your level:",
    card_words: "Flashcards, translation and pronunciation",
    card_grammar: "Short rules with examples",
    card_quiz: "10 questions, instant results",
    words_hint: "Tap the card to see the translation. The 🔊 button reads the word aloud.",
    prev: "← Previous", listen: "🔊 Listen", know: "✓ I know it", unknow: "↺ Learn again", next: "Next →",
    all_words: "All words",
    footer: "© Sevara Teaches · For English learners",
    learned: (k, t) => `${k} / ${t} words learned`,
    best_score: (b) => `best quiz score: ${b} / 10`,
    question: (i, n) => `Question ${i} / ${n}`,
    correct_cnt: (s) => `Correct: ${s}`,
    right: "✅ Correct!", wrong: "❌ Wrong.",
    next_q: "Next question →", see_result: "See result",
    best: (b, n) => `Your best score: ${b} / ${n}`,
    again: "Start again",
    msgs: ["Have another look at the Grammar section 📘", "Not bad, keep going! 💪", "Very good! 👏", "Excellent! 🌟"]
  },
  ru: {
    nav_home: "Главная", nav_words: "Слова", nav_grammar: "Грамматика", nav_quiz: "Тест",
    hero_title: "Учим английский понемногу каждый день",
    hero_sub: "Запоминайте слова, разбирайтесь в грамматике и проверяйте себя тестами.",
    level_label: "Ваш уровень:",
    card_words: "Карточки, перевод и произношение",
    card_grammar: "Короткие правила с примерами",
    card_quiz: "10 вопросов, результат сразу",
    words_hint: "Нажмите на карточку, чтобы увидеть перевод. Кнопка 🔊 произносит слово.",
    prev: "← Назад", listen: "🔊 Слушать", know: "✓ Знаю", unknow: "↺ Учить снова", next: "Далее →",
    all_words: "Все слова",
    footer: "© Sevara Teaches · Для изучающих английский",
    learned: (k, t) => `выучено слов: ${k} / ${t}`,
    best_score: (b) => `лучший результат теста: ${b} / 10`,
    question: (i, n) => `Вопрос ${i} / ${n}`,
    correct_cnt: (s) => `Верно: ${s}`,
    right: "✅ Верно!", wrong: "❌ Неверно.",
    next_q: "Следующий вопрос →", see_result: "Посмотреть результат",
    best: (b, n) => `Ваш лучший результат: ${b} / ${n}`,
    again: "Начать заново",
    msgs: ["Повторите раздел «Грамматика» 📘", "Неплохо, продолжайте! 💪", "Очень хорошо! 👏", "Отлично! 🌟"]
  }
};
