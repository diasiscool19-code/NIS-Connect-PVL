
/* =========================================
   NIS CONNECT — MAIN JAVASCRIPT
========================================= */

const translations = {
    ru: {
        navHome: "Главная",
        navNews: "Новости",
        navEvents: "События",
        navClubs: "Кружки",

        heroSubtitle: "NIS PAVLODAR COMMUNITY",
        heroText: "Пространство для учеников, идей, событий и новых возможностей.",
        exploreEvents: "Смотреть события",
        discoverClubs: "Наши кружки",

        newsLabel: "НОВОСТИ",
        newsTitle: "Всегда оставайся в курсе",
        newsDescription: "Самые важные новости и обновления школьного сообщества.",
        schoolTag: "ШКОЛА",
        newsTitle1: "Новости школы",
        newsText1: "Здесь будут появляться важные новости и объявления школы.",
        newsTitle2: "Жизнь учеников",
        newsText2: "Узнавай о достижениях, проектах и интересных событиях учеников.",
        newsTitle3: "Объявления",
        newsText3: "Не пропускай важную информацию и предстоящие мероприятия.",

        eventsLabel: "СОБЫТИЯ",
        eventsTitle: "Что происходит в NIS?",
        eventsDescription: "Следи за мероприятиями и участвуй в школьной жизни.",
        eventTag: "МЕРОПРИЯТИЕ",
        eventTitle1: "Школьные мероприятия",
        eventText1: "Интересные события, которые объединяют наше сообщество.",
        eventTitle2: "Конкурсы и соревнования",
        eventText2: "Проверяй свои навыки, соревнуйся и открывай новые возможности.",
        eventTitle3: "Встречи и проекты",
        eventText3: "Знакомься с людьми и участвуй в совместных проектах.",

        clubsLabel: "КАТАЛОГ КРУЖКОВ",
        clubsTitle: "Найди своё направление",
        clubsDescription: "Исследуй кружки NIS Pavlodar и выбери то, что тебе интересно.",
        clubsTotal: "кружков в нашей школе",

        categoryArt: "Искусство и творчество",
        categoryArtDesc: "Музыка, театр, дизайн и творчество",
        categorySport: "Спорт",
        categorySportDesc: "Командные игры и физическая активность",
        categoryMind: "Интеллект и образование",
        categoryMindDesc: "Логика, математика и интеллектуальные игры",
        categoryTech: "Технологии и наука",
        categoryTechDesc: "Программирование, инженерия и исследования",
        categoryCommunity: "Общество и коммуникации",
        categoryCommunityDesc: "Дебаты, международные проекты и общение",

        // ART
        club01: "«Асыл мұра» домбыра",
        club02: "Театр «Шабыт»",
        club03: "Вокал",
        club04: "Алтын оймақ",
        club05: "Азбука звукозаписи",
        club06: "Хореография",
        club07: "Terracotta",
        club08: "ARTLine",
        club09: "Творческое письмо",

        // SPORT
        club10: "Футбол (юноши)",
        club11: "Футзал (юноши)",
        club12: "Волейбол (юноши)",
        club13: "Баскетбол (юноши)",
        club14: "Баскетбол (девушки)",
        club15: "«Мерген» — клуб стрельбы",
        club16: "Волейбол (девушки)",
        club17: "Настольный теннис (юноши и девушки)",

        // INTELLECT
        club18: "Шахматы",
        club19: "Тоғызқұмалақ",
        club20: "Логика",
        club21: "Математическая грамотность",
        club22: "MathLab",
        club23: "Математика без границ",
        club24: "Экзаменационный навигатор",
        club25: "ТРИЗ",

        // TECHNOLOGY
        club26: "Ракетостроение",
        club27: "Основы языка Python",
        club28: "Робототехника",
        club29: "Cell Explorers: изучение мира клеток",

        // COMMUNITY
        club30: "Model UN",
        club31: "UNESCO",
        club32: "Дебатный клуб",
        club33: "Парасат — дискуссионный клуб",
        club34: "NIS Talks",
        club35: "Клуб «Забота»",
        club36: "Википедия",

        readMore: "Подробнее",
        footerText: "Создано для сообщества NIS Pavlodar"
    },

    kk: {
        navHome: "Басты бет",
        navNews: "Жаңалықтар",
        navEvents: "Іс-шаралар",
        navClubs: "Үйірмелер",

        heroSubtitle: "NIS PAVLODAR COMMUNITY",
        heroText: "Оқушыларға, идеяларға, іс-шараларға және жаңа мүмкіндіктерге арналған кеңістік.",
        exploreEvents: "Іс-шараларды көру",
        discoverClubs: "Біздің үйірмелер",

        newsLabel: "ЖАҢАЛЫҚТАР",
        newsTitle: "Әрдайым хабардар бол",
        newsDescription: "Мектеп қауымдастығының маңызды жаңалықтары мен жаңартулары.",
        schoolTag: "МЕКТЕП",
        newsTitle1: "Мектеп жаңалықтары",
        newsText1: "Мұнда мектептің маңызды жаңалықтары мен хабарландырулары жарияланады.",
        newsTitle2: "Оқушылар өмірі",
        newsText2: "Оқушылардың жетістіктері, жобалары және қызықты оқиғалары туралы біл.",
        newsTitle3: "Хабарландырулар",
        newsText3: "Маңызды ақпарат пен алдағы іс-шараларды жіберіп алма.",

        eventsLabel: "ІС-ШАРАЛАР",
        eventsTitle: "NIS-те не болып жатыр?",
        eventsDescription: "Іс-шараларды бақылап, мектеп өміріне белсенді қатыс.",
        eventTag: "ІС-ШАРА",
        eventTitle1: "Мектеп іс-шаралары",
        eventText1: "Біздің қауымдастықты біріктіретін қызықты оқиғалар.",
        eventTitle2: "Байқаулар мен жарыстар",
        eventText2: "Қабілеттеріңді сынап, жарыстарға қатысып, жаңа мүмкіндіктерді аш.",
        eventTitle3: "Кездесулер мен жобалар",
        eventText3: "Жаңа адамдармен танысып, бірлескен жобаларға қатыс.",

        clubsLabel: "ҮЙІРМЕЛЕР КАТАЛОГЫ",
        clubsTitle: "Өз бағытыңды таңда",
        clubsDescription: "NIS Pavlodar үйірмелерімен танысып, өзіңе қызықты бағытты таңда.",
        clubsTotal: "мектебіміздегі үйірме",

        categoryArt: "Өнер және шығармашылық",
        categoryArtDesc: "Музыка, театр, дизайн және шығармашылық",
        categorySport: "Спорт",
        categorySportDesc: "Командалық ойындар және дене белсенділігі",
        categoryMind: "Зияткерлік және білім",
        categoryMindDesc: "Логика, математика және зияткерлік ойындар",
        categoryTech: "Технология және ғылым",
        categoryTechDesc: "Бағдарламалау, инженерия және зерттеулер",
        categoryCommunity: "Қоғам және коммуникация",
        categoryCommunityDesc: "Пікірсайыс, халықаралық жобалар және қарым-қатынас",

        // ӨНЕР
        club01: "«Асыл мұра» домбыра",
        club02: "«Шабыт» театры",
        club03: "Вокал",
        club04: "Алтын оймақ",
        club05: "Дыбыс жазу әліппесі",
        club06: "Хореография",
        club07: "Terracotta",
        club08: "ARTLine",
        club09: "Шығармашылық жазу",

        // СПОРТ
        club10: "Футбол (ұлдар)",
        club11: "Футзал (ұлдар)",
        club12: "Волейбол (ұлдар)",
        club13: "Баскетбол (ұлдар)",
        club14: "Баскетбол (қыздар)",
        club15: "«Мерген» ату клубы",
        club16: "Волейбол (қыздар)",
        club17: "Үстел теннисі (ұлдар мен қыздар)",

        // ЗИЯТКЕРЛІК
        club18: "Шахмат",
        club19: "Тоғызқұмалақ",
        club20: "Логика",
        club21: "Математикалық сауаттылық",
        club22: "MathLab",
        club23: "Шекарасыз математика",
        club24: "Емтихан навигаторы",
        club25: "ТРИЗ",

        // ТЕХНОЛОГИЯ
        club26: "Зымыран жасау",
        club27: "Python тілінің негіздері",
        club28: "Робототехника",
        club29: "Cell Explorers: Жасушалар әлемін зерттеу",

        // ҚОҒАМ
        club30: "Model UN",
        club31: "UNESCO",
        club32: "Пікірсайыс клубы",
        club33: "Парасат пікірталас клубы",
        club34: "NIS Talks",
        club35: "Қамқорлық клубы",
        club36: "Уикипедия",

        readMore: "Толығырақ",
        footerText: "NIS Pavlodar қауымдастығы үшін жасалған"
    },

    en: {
        navHome: "Home",
        navNews: "News",
        navEvents: "Events",
        navClubs: "Clubs",

        heroSubtitle: "NIS PAVLODAR COMMUNITY",
        heroText: "A space for students, ideas, events and new opportunities.",
        exploreEvents: "Explore events",
        discoverClubs: "Our clubs",

        newsLabel: "NEWS",
        newsTitle: "Always stay informed",
        newsDescription: "The latest news and updates from our school community.",
        schoolTag: "SCHOOL",
        newsTitle1: "School news",
        newsText1: "Important school news and announcements will appear here.",
        newsTitle2: "Student life",
        newsText2: "Discover student achievements, projects and interesting stories.",
        newsTitle3: "Announcements",
        newsText3: "Stay updated with important information and upcoming events.",

        eventsLabel: "EVENTS",
        eventsTitle: "What's happening at NIS?",
        eventsDescription: "Follow upcoming events and take part in school life.",
        eventTag: "EVENT",
        eventTitle1: "School events",
        eventText1: "Exciting activities that bring our community together.",
        eventTitle2: "Competitions",
        eventText2: "Test your skills, compete and discover new opportunities.",
        eventTitle3: "Meetings and projects",
        eventText3: "Meet new people and participate in collaborative projects.",

        clubsLabel: "CLUB DIRECTORY",
        clubsTitle: "Find your direction",
        clubsDescription: "Explore the clubs at NIS Pavlodar and discover what interests you.",
        clubsTotal: "clubs at our school",

        categoryArt: "Arts and Creativity",
        categoryArtDesc: "Music, theatre, design and creativity",
        categorySport: "Sports",
        categorySportDesc: "Team games and physical activities",
        categoryMind: "Intellectual Development",
        categoryMindDesc: "Logic, mathematics and mind games",
        categoryTech: "Technology and Science",
        categoryTechDesc: "Programming, engineering and research",
        categoryCommunity: "Community and Communication",
        categoryCommunityDesc: "Debates, international projects and communication",

        // ART
        club01: "Asyl Mura Dombra",
        club02: "Shabyt Theatre",
        club03: "Vocal",
        club04: "Altyn Oimaq",
        club05: "Basics of Audio Recording",
        club06: "Choreography",
        club07: "Terracotta",
        club08: "ARTLine",
        club09: "Creative Writing",

        // SPORT
        club10: "Football (Boys)",
        club11: "Futsal (Boys)",
        club12: "Volleyball (Boys)",
        club13: "Basketball (Boys)",
        club14: "Basketball (Girls)",
        club15: "Mergen Archery Club",
        club16: "Volleyball (Girls)",
        club17: "Table Tennis (Boys and Girls)",

        // INTELLECT
        club18: "Chess",
        club19: "Togyzkumalak",
        club20: "Logic",
        club21: "Mathematical Literacy",
        club22: "MathLab",
        club23: "Mathematics Without Borders",
        club24: "Exam Navigator",
        club25: "TRIZ",

        // TECHNOLOGY
        club26: "Rocket Engineering",
        club27: "Python Basics",
        club28: "Robotics",
        club29: "Cell Explorers: Discovering the World of Cells",

        // COMMUNITY
        club30: "Model UN",
        club31: "UNESCO",
        club32: "Debate Club",
        club33: "Parasat Debate Club",
        club34: "NIS Talks",
        club35: "Care Club",
        club36: "Wikipedia",

        readMore: "Read more",
        footerText: "Made for the NIS Pavlodar community"
    }
};


/* =========================================
   SAFE LOCAL STORAGE
========================================= */

function getSavedSetting(key, fallback) {
    try {
        return localStorage.getItem(key) || fallback;
    } catch (error) {
        return fallback;
    }
}

function saveSetting(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn("Could not save setting:", key);
    }
}


/* =========================================
   LANGUAGE SYSTEM
========================================= */

function changeLanguage(language) {
    const selectedTranslations = translations[language];

    if (!selectedTranslations) return;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (selectedTranslations[key] !== undefined) {
            element.textContent = selectedTranslations[key];
        }
    });

    document.querySelectorAll(".language-button").forEach(button => {
        const isActive = button.dataset.lang === language;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);
    });

    saveSetting("nisLanguage", language);
}


/* =========================================
   THEME SYSTEM
========================================= */

const themes = ["blue", "green", "coffee"];

// Цвет панели мобильного браузера для каждой темы
const themeColors = {
    blue: "#080e1c",
    green: "#071711",
    coffee: "#f5efe6"
};

function changeTheme(theme) {
    if (!themes.includes(theme)) return;

    document.documentElement.setAttribute("data-theme", theme);

    const logo = document.getElementById("site-logo");

    if (logo) {
        const logoPath = logo.dataset[theme];

        if (logoPath) {
            logo.src = logoPath;
        }
    }

    document.querySelectorAll(".theme-button").forEach(button => {
        const isActive = button.dataset.theme === theme;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);
    });

    const themeMeta = document.querySelector('meta[name="theme-color"]');

    if (themeMeta) {
        themeMeta.content = themeColors[theme];
    }

    saveSetting("nisTheme", theme);
}


/* =========================================
   LANGUAGE BUTTONS
========================================= */

document.querySelectorAll(".language-button").forEach(button => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.lang);
    });
});


/* =========================================
   THEME BUTTONS
========================================= */

document.querySelectorAll(".theme-button").forEach(button => {
    button.addEventListener("click", () => {
        changeTheme(button.dataset.theme);
    });
});


/* =========================================
   HEADER HEIGHT
   Чтобы шапка не перекрывала разделы при прокрутке.
========================================= */

const siteHeader = document.querySelector("header");

if (siteHeader && "ResizeObserver" in window) {
    new ResizeObserver(() => {
        document.documentElement.style.setProperty(
            "--header-height",
            `${siteHeader.offsetHeight}px`
        );
    }).observe(siteHeader);
}


/* =========================================
   SMOOTH SCROLL
========================================= */

document.querySelectorAll("[data-scroll]").forEach(button => {
    button.addEventListener("click", () => {
        const target = document.getElementById(button.dataset.scroll);

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


/* =========================================
   CLUB ACCORDION
   Only one category can be open at a time.
========================================= */

const clubCategories = document.querySelectorAll(".club-category");

clubCategories.forEach(category => {
    category.addEventListener("toggle", () => {
        if (!category.open) return;

        clubCategories.forEach(otherCategory => {
            if (otherCategory !== category) {
                otherCategory.open = false;
            }
        });
    });
});


/* =========================================
   LOAD SAVED SETTINGS
========================================= */

const savedLanguage = getSavedSetting("nisLanguage", "ru");
const savedTheme = getSavedSetting("nisTheme", "blue");

changeLanguage(
    translations[savedLanguage] ? savedLanguage : "ru"
);

changeTheme(
    themes.includes(savedTheme) ? savedTheme : "blue"
);


/* =========================================
   MAMBO EASTER EGG
========================================= */

const mamboButton = document.getElementById("mambo-button");
const mamboSound = document.getElementById("mambo-sound");

if (mamboButton && mamboSound) {
    function playMambo() {
        mamboSound.currentTime = 0;
        mamboSound.play().catch(console.warn);
    }

    mamboButton.addEventListener("click", playMambo);

    mamboButton.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            playMambo();
        }
    });
}


/* =========================================
   NEWS AND EVENTS FROM GOOGLE SHEETS
   Столбцы: Тип, Заголовок, Дата, Текст, Ссылка
========================================= */

const SHEET_URL = "https://script.google.com/macros/s/AKfycbwOefLUxa0ONw887AnlLk9SJ0nmncE6qO8i0abkFaCmwH3jebxdir7zTVjKpv_qk55u/exec";

const MAX_CARDS = 6;

// Загружает строки таблицы через тег <script> (JSONP).
// Так браузер не блокирует запрос, даже если сайт открыт как файл.
function requestRows() {
    return new Promise((resolve, reject) => {
        const callbackName = "nisSheetCallback";
        const script = document.createElement("script");

        function finish() {
            clearTimeout(timer);
            script.remove();
            delete window[callbackName];
        }

        const timer = setTimeout(() => {
            finish();
            reject(new Error("The table did not respond"));
        }, 15000);

        window[callbackName] = rows => {
            finish();
            resolve(rows);
        };

        script.onerror = () => {
            finish();
            reject(new Error("Could not connect to the table"));
        };

        script.src = `${SHEET_URL}?callback=${callbackName}&t=${Date.now()}`;
        document.body.append(script);
    });
}

// Понимает даты вида 04.12.2026, 2026-12-04 и 12/04/2026
function parseDate(value) {
    let match = value.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/);
    if (match) return new Date(match[3], match[2] - 1, match[1]);

    match = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (match) return new Date(match[1], match[2] - 1, match[3]);

    match = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (match) return new Date(match[3], match[1] - 1, match[2]);

    return null;
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text) element.textContent = text;

    return element;
}

function createTranslated(tag, className, key) {
    const language = translations[document.documentElement.lang] || translations.ru;
    const element = createElement(tag, className, language[key]);

    element.dataset.i18n = key;

    return element;
}

// textContent не даёт вставить на сайт чужой HTML-код
function createCard(item, tagKey) {
    const card = createElement("article", "card");

    card.append(
        createTranslated("span", "card-tag", tagKey),
        createElement("span", "card-date", item.dateText),
        createElement("h3", "", item.title),
        createElement("p", "", item.text)
    );

    if (/^https?:\/\//i.test(item.link)) {
        const link = createTranslated("a", "card-link", "readMore");

        link.href = item.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        card.append(link);
    }

    return card;
}

function showCards(sectionId, items, tagKey) {
    const container = document.querySelector(`#${sectionId} .cards`);

    // Если записей нет, остаются обычные карточки-заглушки
    if (!container || items.length === 0) return;

    container.classList.add("cards-live");
    container.replaceChildren(
        ...items.slice(0, MAX_CARDS).map(item => createCard(item, tagKey))
    );
}

async function loadSheet() {
    try {
        const rows = await requestRows();

        const items = rows
            .slice(1)
            .map(row => {
                const [type = "", title = "", dateText = "", text = "", link = ""] =
                    row.map(value => value.trim());

                return { type, title, dateText, text, link, date: parseDate(dateText) };
            })
            .filter(item => item.title);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Новости: сначала самые свежие
        const news = items
            .filter(item => item.type === "Новость")
            .reverse()
            .sort((a, b) => (b.date || 0) - (a.date || 0));

        // Мероприятия: только сегодняшние и будущие, ближайшие первыми
        const events = items
            .filter(item => item.type === "Мероприятие" && item.date >= today)
            .sort((a, b) => a.date - b.date);

        showCards("news", news, "schoolTag");
        showCards("events", events, "eventTag");
    } catch (error) {
        console.warn("Could not load news and events:", error);
    }
}

loadSheet();
