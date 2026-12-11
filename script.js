
const $ = (id) => document.getElementById(id);

let currentCountry = null;
let selectedLanguage = "ru";

const countries = [
  { name: "Аурелия", capital: "Аурис", color: "#2878d0" },
  { name: "Варкон", capital: "Варград", color: "#bd4141" },
  { name: "Вердия", capital: "Вердан", color: "#31965c" },
  { name: "Нордия", capital: "Нордхейм", color: "#a18a42" },
  { name: "Солария", capital: "Солис", color: "#b879d6" }
];

const screens = [
  "mainMenu",
  "worldMenu",
  "countryMenu",
  "existingCountryMenu",
  "createCountryMenu",
  "profileMenu",
  "settingsMenu",
  "gameScreen"
];

function showScreen(id) {
  screens.forEach(screen => {
    $(screen).classList.toggle("active", screen === id);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-back]").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.back);
  });
});

// Главное меню

$("startBtn").addEventListener("click", () => {
  showScreen("worldMenu");
});

$("profileBtn").addEventListener("click", () => {
  showScreen("profileMenu");
});

$("settingsBtn").addEventListener("click", () => {
  showScreen("settingsMenu");
});

// Игровые миры

$("newWorldBtn").addEventListener("click", () => {
  showScreen("countryMenu");
});

$("joinWorldBtn").addEventListener("click", () => {
  alert("Система подключения к игровым мирам будет добавлена позже.");
});

// Выбор страны

$("existingCountryBtn").addEventListener("click", () => {
  renderCountries();
  showScreen("existingCountryMenu");
});

function renderCountries() {
  const list = $("countryList");
  list.innerHTML = "";

  countries.forEach(country => {
    const button = document.createElement("button");

    button.textContent = country.name;
    button.style.borderLeft = `5px solid ${country.color}`;

    button.addEventListener("click", () => {
      selectCountry(country);
    });

    list.appendChild(button);
  });
}

function selectCountry(country) {
  currentCountry = country;
  startGame();
}

// Создание собственной страны

$("createCountryBtn").addEventListener("click", () => {
  showScreen("createCountryMenu");
});

$("saveCountryBtn").addEventListener("click", () => {
  const name = $("countryName").value.trim();
  const capital = $("capitalName").value.trim();
  const color = $("countryColor").value;

  if (!name || !capital) {
    alert("Заполни название страны и столицы.");
    return;
  }

  if (name.length < 2 || capital.length < 2) {
    alert("Название страны и столицы должны содержать минимум 2 символа.");
    return;
  }

  currentCountry = {
    name,
    capital,
    color
  };

  startGame();
});

// Запуск игры

function startGame() {
  if (!currentCountry) return;

  $("gameCountryName").textContent =
    currentCountry.name.toUpperCase();

  $("gameCapital").textContent =
    currentCountry.capital;

  $("gameCountryName").style.color =
    currentCountry.color;

  saveGame();
  showScreen("gameScreen");
}

// Локальное сохранение прототипа

function saveGame() {
  try {
    const data = {
      country: currentCountry,
      language: selectedLanguage
    };

    localStorage.setItem(
      "brokenWorldSave",
      JSON.stringify(data)
    );
  } catch (error) {
    console.error("Ошибка сохранения:", error);
  }
}

function loadGame() {
  try {
    const saved = localStorage.getItem("brokenWorldSave");

    if (!saved) return;

    const data = JSON.parse(saved);

    if (data.language) {
      selectedLanguage = data.language;
      $("languageSelect").value = selectedLanguage;
    }

    if (data.country &&
        data.country.name &&
        data.country.capital) {
      currentCountry = data.country;
    }
  } catch (error) {
    console.error("Ошибка загрузки сохранения:", error);
  }
}

// Выбор языка

const translations = {
  ru: {
    start: "НАЧАТЬ ИГРУ",
    profile: "ПРОФИЛЬ",
    settings: "НАСТРОЙКИ",
    world: "ИГРОВОЙ МИР",
    newWorld: "СОЗДАТЬ НОВЫЙ МИР",
    joinWorld: "ПРИСОЕДИНИТЬСЯ К МИРУ",
    chooseCountry: "ВЫБОР СТРАНЫ",
    existingCountry: "ВЫБРАТЬ СТРАНУ",
    createCountry: "СОЗДАТЬ СВОЮ СТРАНУ",
    saveCountry: "СОЗДАТЬ ГОСУДАРСТВО"
  },

  uk: {
    start: "ПОЧАТИ ГРУ",
    profile: "ПРОФІЛЬ",
    settings: "НАЛАШТУВАННЯ",
    world: "ІГРОВИЙ СВІТ",
    newWorld: "СТВОРИТИ НОВИЙ СВІТ",
    joinWorld: "ПРИЄДНАТИСЯ ДО СВІТУ",
    chooseCountry: "ВИБІР КРАЇНИ",
    existingCountry: "ОБРАТИ КРАЇНУ",
    createCountry: "СТВОРИТИ СВОЮ КРАЇНУ",
    saveCountry: "СТВОРИТИ ДЕРЖАВУ"
  },

  en: {
    start: "START GAME",
    profile: "PROFILE",
    settings: "SETTINGS",
    world: "GAME WORLD",
    newWorld: "CREATE NEW WORLD",
    joinWorld: "JOIN WORLD",
    chooseCountry: "COUNTRY SELECT",
    existingCountry: "SELECT COUNTRY",
    createCountry: "CREATE YOUR COUNTRY",
    saveCountry: "CREATE COUNTRY"
  }
};

function changeLanguage(language) {
  if (!translations[language]) return;

  selectedLanguage = language;

  const t = translations[language];

  $("startBtn").textContent = t.start;
  $("profileBtn").textContent = t.profile;
  $("settingsBtn").textContent = t.settings;
  $("newWorldBtn").textContent = t.newWorld;
  $("joinWorldBtn").textContent = t.joinWorld;
  $("existingCountryBtn").textContent = t.existingCountry;
  $("createCountryBtn").textContent = t.createCountry;
  $("saveCountryBtn").textContent = t.saveCountry;

  $("worldMenu").querySelector("h2").textContent = t.world;
  $("countryMenu").querySelector("h2").textContent = t.chooseCountry;

  $("languageBtn").textContent = language.toUpperCase();

  saveGame();
}

$("languageSelect").addEventListener("change", event => {
  changeLanguage(event.target.value);
});

$("languageBtn").addEventListener("click", () => {
  const languages = ["ru", "uk", "en"];
  const index = languages.indexOf(selectedLanguage);
  const next = languages[(index + 1) % languages.length];

  $("languageSelect").value = next;
  changeLanguage(next);
});

// Инициализация

loadGame();
changeLanguage(selectedLanguage);

console.log("BROKEN WORLD initialized.");
