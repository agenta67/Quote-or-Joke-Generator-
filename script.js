const GARDEN_URL = "https://quote-garden.onrender.com/api/v3";
const QUOTABLE_URL = "https://api.quotable.io";
const FAV_KEY = "quote-generator:favorites";
const QOD_KEY = "quote-generator:qod";
const CATEGORY_GENRES = {
  motivation: ["motivational", "inspirational", "dreams", "goals", "courage", "hope"],
  love: ["love", "romantic", "relationship", "friendship", "marriage"],
  life: ["life", "happiness", "living", "change", "time"],
  success: ["success", "business", "leadership", "money", "work"],
  philosophy: ["philosophy", "wisdom", "truth", "knowledge", "mind", "thinking"]
};
const QUOTABLE_TAGS = {
  motivation: "inspirational|future",
  love: "love|friendship",
  life: "life|happiness",
  success: "success|business",
  philosophy: "wisdom|literature"
};
const LOCAL_QUOTES = [
  { lang: "en", category: "motivation", author: "Steve Jobs", text: "The only way to do great work is to love what you do." },
  { lang: "en", category: "motivation", author: "Nelson Mandela", text: "It always seems impossible until it's done." },
  { lang: "en", category: "motivation", author: "Theodore Roosevelt", text: "Believe you can and you're halfway there." },
  { lang: "en", category: "motivation", author: "Abraham Lincoln", text: "Whatever you are, be a good one." },
  { lang: "en", category: "love", author: "Mahatma Gandhi", text: "Where there is love there is life." },
  { lang: "en", category: "love", author: "David Viscott", text: "To love and be loved is to feel the sun from both sides." },
  { lang: "en", category: "love", author: "Stephen Chbosky", text: "We accept the love we think we deserve." },
  { lang: "en", category: "love", author: "William Shakespeare", text: "Love all, trust a few, do wrong to none." },
  { lang: "en", category: "life", author: "John Lennon", text: "Life is what happens when you're busy making other plans." },
  { lang: "en", category: "life", author: "Albert Einstein", text: "In the middle of difficulty lies opportunity." },
  { lang: "en", category: "life", author: "Confucius", text: "Life is really simple, but we insist on making it complicated." },
  { lang: "en", category: "life", author: "Dalai Lama", text: "The purpose of our lives is to be happy." },
  { lang: "en", category: "success", author: "Winston Churchill", text: "Success is not final, failure is not fatal: it is the courage to continue that counts." },
  { lang: "en", category: "success", author: "Henry David Thoreau", text: "Success usually comes to those who are too busy to be looking for it." },
  { lang: "en", category: "success", author: "Thomas Jefferson", text: "I find that the harder I work, the more luck I seem to have." },
  { lang: "en", category: "success", author: "John D. Rockefeller", text: "Don't be afraid to give up the good to go for the great." },
  { lang: "en", category: "philosophy", author: "Socrates", text: "The unexamined life is not worth living." },
  { lang: "en", category: "philosophy", author: "René Descartes", text: "I think, therefore I am." },
  { lang: "en", category: "philosophy", author: "Friedrich Nietzsche", text: "He who has a why to live can bear almost any how." },
  { lang: "en", category: "philosophy", author: "Aristotle", text: "Happiness depends upon ourselves." },
  { lang: "ru", category: "motivation", author: "Александр Суворов", text: "Тяжело в учении — легко в бою." },
  { lang: "ru", category: "motivation", author: "Максим Горький", text: "Рождённый ползать летать не может." },
  { lang: "ru", category: "motivation", author: "Лев Толстой", text: "Все думают об изменении мира, но никто не думает о том, как изменить себя." },
  { lang: "ru", category: "motivation", author: "Козьма Прутков", text: "Если хочешь быть счастливым — будь им." },
  { lang: "ru", category: "love", author: "Иван Тургенев", text: "Любовь сильнее смерти и страха смерти." },
  { lang: "ru", category: "love", author: "Лев Толстой", text: "Всё, что я понимаю, я понимаю только потому, что люблю." },
  { lang: "ru", category: "love", author: "Антуан де Сент-Экзюпери", text: "Любить — это не значит смотреть друг на друга, а значит смотреть вместе в одном направлении." },
  { lang: "ru", category: "life", author: "Антуан де Сент-Экзюпери", text: "Мы в ответе за тех, кого приручили." },
  { lang: "ru", category: "life", author: "Антон Чехов", text: "В человеке всё должно быть прекрасно: и лицо, и одежда, и душа, и мысли." },
  { lang: "ru", category: "life", author: "Лев Толстой", text: "Все счастливые семьи похожи друг на друга, каждая несчастливая семья несчастлива по-своему." },
  { lang: "ru", category: "life", author: "Александр Пушкин", text: "Привычка свыше нам дана: замена счастию она." },
  { lang: "ru", category: "success", author: "Антон Чехов", text: "Краткость — сестра таланта." },
  { lang: "ru", category: "success", author: "Альберт Эйнштейн", text: "Воображение важнее знания." },
  { lang: "ru", category: "success", author: "Михаил Ломоносов", text: "Тот не может быть добрым человеком, кто не любит трудиться." },
  { lang: "ru", category: "philosophy", author: "Фёдор Достоевский", text: "Красота спасёт мир." },
  { lang: "ru", category: "philosophy", author: "Фёдор Достоевский", text: "Тайна человеческого существования не в том, чтобы просто жить, а в том, для чего жить." },
  { lang: "ru", category: "philosophy", author: "Сократ", text: "Я знаю, что ничего не знаю." },
  { lang: "ru", category: "philosophy", author: "Михаил Булгаков", text: "Рукописи не горят." }
];
const RU_AUTHORS = {
  "эйнштейн": "Albert Einstein", "шекспир": "William Shakespeare", "черчилл": "Winston Churchill",
  "джобс": "Steve Jobs", "ганди": "Mahatma Gandhi", "линкольн": "Abraham Lincoln",
  "сократ": "Socrates", "аристотел": "Aristotle", "платон": "Plato", "конфуци": "Confucius",
  "ницше": "Friedrich Nietzsche", "декарт": "Rene Descartes", "мандел": "Nelson Mandela",
  "рузвельт": "Theodore Roosevelt", "франклин": "Benjamin Franklin", "твен": "Mark Twain",
  "уайльд": "Oscar Wilde", "уайлд": "Oscar Wilde", "лао": "Lao Tzu", "будд": "Buddha",
  "леннон": "John Lennon", "эдисон": "Thomas Edison", "форд": "Henry Ford",
  "джефферсон": "Thomas Jefferson", "торо": "Henry David Thoreau", "эмерсон": "Ralph Waldo Emerson",
  "толстой": "Leo Tolstoy", "достоевск": "Fyodor Dostoevsky", "чехов": "Anton Chekhov",
  "пушкин": "Alexander Pushkin", "гёте": "Johann Wolfgang von Goethe", "гете": "Johann Wolfgang von Goethe",
  "аврели": "Marcus Aurelius", "сенек": "Seneca", "дарвин": "Charles Darwin", "ньютон": "Isaac Newton",
  "тесла": "Nikola Tesla", "рокфеллер": "John D. Rockefeller", "далай": "Dalai Lama",
  "наполеон": "Napoleon Bonaparte", "маркс": "Karl Marx", "кеннеди": "John F. Kennedy",
  "оруэлл": "George Orwell", "хемингуэй": "Ernest Hemingway", "вольтер": "Voltaire",
  "паскал": "Blaise Pascal", "кант": "Immanuel Kant", "шопенгауэр": "Arthur Schopenhauer",
  "мать тереза": "Mother Teresa", "маск": "Elon Musk", "гейтс": "Bill Gates"
};
const $ = (id) => document.getElementById(id);
const els = {
  category: $("category"),
  language: $("language"),
  newQuote: $("newQuote"),
  quoteBox: $("quoteBox"),
  quoteText: $("quoteText"),
  quoteAuthor: $("quoteAuthor"),
  quoteTag: $("quoteTag"),
  favBtn: $("favBtn"),
  copyBtn: $("copyBtn"),
  shareBtn: $("shareBtn"),
  shareLinks: $("shareLinks"),
  shareTelegram: $("shareTelegram"),
  shareWhatsapp: $("shareWhatsapp"),
  shareTwitter: $("shareTwitter"),
  searchForm: $("searchForm"),
  searchInput: $("searchInput"),
  searchResults: $("searchResults"),
  favList: $("favList"),
  favCount: $("favCount"),
  qodText: $("qodText"),
  qodAuthor: $("qodAuthor"),
  qodFav: $("qodFav"),
  qodCopy: $("qodCopy"),
  toast: $("toast")
};
if (!els.language) {
  els.language = { value: "all", addEventListener() {} };
}
Object.entries(els).forEach(([name, el]) => {
  if (!el) console.error(`В index.html не найден элемент с id="${name}"`);
});
let currentQuote = null;
let qodQuote = null;
let requestId = 0;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => els.toast.classList.remove("show"), 2000);
}
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
const dayNumber = () => Math.floor(Date.now() / 86400000);
const hasCyrillic = (s) => /[а-яё]/i.test(s);
const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function dedupe(list) {
  const seen = new Set();
  return list.filter((q) => (seen.has(q.id) ? false : (seen.add(q.id), true)));
}
function normalize(q, fallbackCategory = "") {
  const text = String(q.quoteText || q.content || q.text || "").trim();
  const author = String(q.quoteAuthor || q.author || "Unknown").trim();
  return {
    id: q._id || `${author}::${text}`.slice(0, 140),
    text,
    author,
    lang: q.lang || "en",
    category: q.quoteGenre || q.category || fallbackCategory || (q.tags && q.tags[0]) || ""
  };
}
async function fetchJson(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}
const gardenFetch = (path) => fetchJson(GARDEN_URL + path, 8000);
const quotableFetch = (path) => fetchJson(QUOTABLE_URL + path, 8000);
let gardenGenres = null; // Set доступных жанров (или null, если не удалось загрузить)
async function loadGenres() {
  try {
    const json = await gardenFetch("/genres");
    const list = (json.data || []).map((g) => (typeof g === "string" ? g : g.name)).filter(Boolean);
    gardenGenres = new Set(list.map((g) => g.toLowerCase()));
  } catch (err) {
    console.warn("Не удалось загрузить список жанров:", err.message);
  }
}
function genresFor(category) {
  const candidates = CATEGORY_GENRES[category] || [];
  if (!gardenGenres) return candidates;
  const real = candidates.filter((g) => gardenGenres.has(g));
  return real.length ? real : candidates;
}
async function gardenRandom(category, count = 20) {
  let path = `/quotes/random?count=${count}`;
  if (category) path += "&genre=" + encodeURIComponent(pickRandom(genresFor(category)));
  const json = await gardenFetch(path);
  return (json.data || []).map((q) => normalize(q, category));
}
async function quotableRandom(category, count = 20) {
  let path = `/quotes/random?limit=${count}`;
  if (category) path += "&tags=" + encodeURIComponent(QUOTABLE_TAGS[category]);
  const data = await quotableFetch(path);
  return (Array.isArray(data) ? data : [data]).map((q) => normalize(q, category));
}
function localQuotes(category, lang) {
  return LOCAL_QUOTES
    .filter((q) => (!category || q.category === category) && (lang === "all" || q.lang === lang))
    .map((q) => normalize(q));
}
const pools = {};
const refilling = {};
const recent = [];
async function fetchRemote(category, count = 20) {
  const tasks = [gardenRandom(category, count), quotableRandom(category, count)].map((p) =>
    p.then((r) => (r.length ? r : Promise.reject(new Error("empty"))))
  );
  try {
    return await Promise.any(tasks);
  } catch {
    console.warn("Ни один API не ответил — работаем на локальных цитатах");
    return [];
  }
}
async function buildPool(category, lang) {
  const items = lang !== "ru" ? await fetchRemote(category) : [];
  return shuffle(dedupe(items.concat(localQuotes(category, lang))));
}
function takeFromPool(pool) {
  const idx = pool.findIndex((q) => !recent.includes(q.id) && (!currentQuote || q.id !== currentQuote.id));
  return idx >= 0 ? pool.splice(idx, 1)[0] : null;
}
async function refillInBackground(key, category, lang) {
  if (refilling[key]) return;
  refilling[key] = true;
  try {
    const fresh = await buildPool(category, lang);
    pools[key] = dedupe((pools[key] || []).concat(fresh));
  } finally {
    refilling[key] = false;
  }
}
async function getNextQuote(category, lang) {
  const key = `${category}|${lang}`;
  let pool = pools[key] || [];
  let q = takeFromPool(pool);
  if (!q) {
    pool = shuffle(localQuotes(category, lang));
    q = takeFromPool(pool);
  }
  if (!q) {
    recent.length = 0;
    q = takeFromPool(pool) || pool[0];
  }
  pools[key] = pool;
  if (q) {
    recent.push(q.id);
    if (recent.length > 40) recent.shift();
  }
  if (pool.length < 6) refillInBackground(key, category, lang);
  return q;
}
function renderQuote(q) {
  currentQuote = q;
  els.quoteText.textContent = `«${q.text}»`;
  els.quoteAuthor.textContent = q.author;
  els.quoteTag.textContent = q.category;
  updateFavButtons();
  updateShareLinks();
}
async function loadNewQuote() {
  const myRequest = ++requestId;
  els.newQuote.disabled = true;
  els.quoteBox.classList.add("loading");
  const q = await getNextQuote(els.category.value, els.language.value);
  if (myRequest !== requestId) return;
  if (q) renderQuote(q);
  els.quoteBox.classList.remove("loading");
  els.newQuote.disabled = false;
}
function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY)) || [];
  } catch {
    return [];
  }
}
function saveFavorites(list) {
  localStorage.setItem(FAV_KEY, JSON.stringify(list));
}
function isFavorite(q) {
  return !!q && getFavorites().some((f) => f.id === q.id);
}
function toggleFavorite(q) {
  if (!q) return;
  let favs = getFavorites();
  if (isFavorite(q)) {
    favs = favs.filter((f) => f.id !== q.id);
    showToast("Удалено из избранного");
  } else {
    favs.unshift(q);
    showToast("Добавлено в избранное");
  }
  saveFavorites(favs);
  renderFavorites();
  updateFavButtons();
  document.querySelectorAll("#searchResults .fav-toggle").forEach((btn) => {
    btn.textContent = isFavorite(btn._quote) ? "★ В избранном" : "☆ В избранное";
  });
}
function updateFavButtons() {
  const set = (btn, q) => {
    const fav = isFavorite(q);
    btn.textContent = fav ? "★ В избранном" : "☆ В избранное";
    btn.classList.toggle("active", fav);
  };
  set(els.favBtn, currentQuote);
  set(els.qodFav, qodQuote);
}
function createItem(q, { removable = false } = {}) {
  const item = document.createElement("div");
  item.className = "item";
  const p = document.createElement("p");
  p.textContent = `«${q.text}»`;
  const author = document.createElement("div");
  author.className = "author";
  author.textContent = "— " + q.author;
  const actions = document.createElement("div");
  actions.className = "actions";
  const copy = document.createElement("button");
  copy.className = "btn small ghost";
  copy.textContent = "Копировать";
  copy.addEventListener("click", () => copyQuote(q));
  actions.appendChild(copy);
  if (removable) {
    const del = document.createElement("button");
    del.className = "btn small danger";
    del.textContent = "Удалить";
    del.addEventListener("click", () => toggleFavorite(q));
    actions.appendChild(del);
  } else {
    const fav = document.createElement("button");
    fav.className = "btn small fav-toggle";
    fav._quote = q;
    fav.textContent = isFavorite(q) ? "★ В избранном" : "☆ В избранное";
    fav.addEventListener("click", () => toggleFavorite(q));
    actions.appendChild(fav);
  }
  item.append(p, author, actions);
  return item;
}
function renderFavorites() {
  const favs = getFavorites();
  els.favCount.textContent = favs.length;
  els.favList.innerHTML = "";
  if (!favs.length) {
    els.favList.innerHTML = '<div class="empty">Пока пусто. Добавьте понравившиеся цитаты ☆</div>';
    return;
  }
  favs.forEach((q) => els.favList.appendChild(createItem(q, { removable: true })));
}
function russianToEnglishNames(query) {
  const q = query.toLowerCase();
  const words = q.split(/\s+/).filter((w) => w.length >= 3);
  const found = new Set();
  for (const [stem, english] of Object.entries(RU_AUTHORS)) {
    if (q.includes(stem)) { found.add(english); continue; }
    if (words.some((w) => stem.startsWith(w) || w.startsWith(stem))) found.add(english);
  }
  return [...found];
}
function searchLocal(query) {
  const s = query.toLowerCase();
  const surnames = hasCyrillic(query)
    ? russianToEnglishNames(query).map((n) => n.toLowerCase().split(" ").pop())
    : [];
  return LOCAL_QUOTES.filter((q) => {
    const text = q.text.toLowerCase();
    const author = q.author.toLowerCase();
    if (text.includes(s) || author.includes(s)) return true;
    return surnames.some((n) => author.includes(n));
  }).map((q) => normalize(q));
}
async function searchGarden(term) {
  const t = encodeURIComponent(term);
  const [byAuthor, byText] = await Promise.allSettled([
    gardenFetch(`/quotes?author=${t}&limit=20`),
    gardenFetch(`/quotes?query=${t}&limit=20`)
  ]);
  let items = [];
  for (const r of [byAuthor, byText]) {
    if (r.status === "fulfilled") items = items.concat((r.value.data || []).map((q) => normalize(q)));
  }
  if (!items.length && byAuthor.status === "rejected" && byText.status === "rejected") {
    throw new Error("garden search failed");
  }
  return items;
}
async function searchQuotable(term) {
  const data = await quotableFetch(`/search/quotes?query=${encodeURIComponent(term)}&limit=20`);
  return (data.results || []).map((q) => normalize(q));
}
async function searchRemote(term) {
  try {
    const items = await searchGarden(term);
    if (items.length) return items;
  } catch (err) {
    console.warn("Поиск в Quote Garden не удался:", err.message);
  }
  try {
    return await searchQuotable(term);
  } catch (err) {
    console.warn("Поиск в Quotable не удался:", err.message);
    return [];
  }
}
async function searchQuotes(query) {
  const local = searchLocal(query);
  const terms = hasCyrillic(query) ? russianToEnglishNames(query) : [query];
  let remote = [];
  for (const term of terms) remote = remote.concat(await searchRemote(term));
  return hasCyrillic(query) ? dedupe(local.concat(remote)) : dedupe(remote.concat(local));
}
async function handleSearch(e) {
  e.preventDefault();
  const query = els.searchInput.value.trim();
  if (!query) return;
  els.searchResults.innerHTML = '<div class="empty">Поиск... (первый запрос может занять до 20 секунд)</div>';
  const results = await searchQuotes(query);
  els.searchResults.innerHTML = "";
  if (!results.length) {
    els.searchResults.innerHTML =
      '<div class="empty">Ничего не найдено. Попробуйте другое имя автора или слово (по-русски или по-английски).</div>';
    return;
  }
  results.forEach((q) => els.searchResults.appendChild(createItem(q)));
}
const formatQuote = (q) => `«${q.text}» — ${q.author}`;
async function copyQuote(q) {
  if (!q) return;
  const text = formatQuote(q);
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  showToast("Цитата скопирована");
}
function updateShareLinks() {
  if (!currentQuote) return;
  const text = encodeURIComponent(formatQuote(currentQuote));
  const url = encodeURIComponent(location.href.startsWith("http") ? location.href : "");
  els.shareTelegram.href = `https://t.me/share/url?url=${url}&text=${text}`;
  els.shareWhatsapp.href = `https://wa.me/?text=${text}`;
  els.shareTwitter.href = `https://twitter.com/intent/tweet?text=${text}`;
}
async function shareQuote() {
  if (!currentQuote) return;
  if (navigator.share) {
    try {
      await navigator.share({ title: "Quote Generator", text: formatQuote(currentQuote) });
      return;
    } catch {
    }
  }
  els.shareLinks.hidden = !els.shareLinks.hidden;
}
async function loadQuoteOfDay() {
  const today = todayKey();
  try {
    const saved = JSON.parse(localStorage.getItem(QOD_KEY));
    if (saved && saved.date === today) {
      qodQuote = saved.quote;
      renderQod();
      return;
    }
  } catch {}
  let q = (await fetchRemote("philosophy", 5))[0] || null;
  if (!q) q = normalize(LOCAL_QUOTES[dayNumber() % LOCAL_QUOTES.length]);
  qodQuote = q;
  localStorage.setItem(QOD_KEY, JSON.stringify({ date: today, quote: q }));
  renderQod();
}
function renderQod() {
  els.qodText.textContent = `«${qodQuote.text}»`;
  els.qodAuthor.textContent = qodQuote.author;
  updateFavButtons();
}
els.newQuote.addEventListener("click", loadNewQuote);
els.category.addEventListener("change", loadNewQuote);
els.language.addEventListener("change", loadNewQuote);
els.favBtn.addEventListener("click", () => toggleFavorite(currentQuote));
els.copyBtn.addEventListener("click", () => copyQuote(currentQuote));
els.shareBtn.addEventListener("click", shareQuote);
els.searchForm.addEventListener("submit", handleSearch);
els.qodFav.addEventListener("click", () => toggleFavorite(qodQuote));
els.qodCopy.addEventListener("click", () => copyQuote(qodQuote));
renderFavorites();
loadGenres();        
loadQuoteOfDay();    
loadNewQuote();      