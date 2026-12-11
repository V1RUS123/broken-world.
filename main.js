
document.addEventListener("DOMContentLoaded", () => {

  console.log("BROKEN WORLD: game started.");

  const $ = id => document.getElementById(id);

  const Game = {
    day: 1,
    paused: false
  };

  window.Game = Game;

  // Переключение экранов
  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(screen => {
      screen.classList.remove("active");
    });

    $(id).classList.add("active");
  }

  // Форматирование чисел
  function formatNumber(value) {
    return Math.floor(value).toLocaleString("ru-RU");
  }

  // Отображение ресурсов
  function updateResources(resources) {
    const names = {
      food: "Еда",
      wood: "Дерево",
      stone: "Камень",
      metal: "Металл",
      oil: "Нефть",
      gas: "Газ",
      uranium: "Уран"
    };

    $("resourceList").innerHTML = "";

    for (const resource in resources) {
      const item = document.createElement("p");

      item.textContent =
        names[resource] + ": " +
        formatNumber(resources[resource]);

      $("resourceList").appendChild(item);
    }
  }

  // Обновление экономики
  function updateEconomy() {
    const report = Economy.getReport();

    $("treasury").textContent =
      formatNumber(report.treasury);

    $("population").textContent =
      formatNumber(report.population);

    $("income").textContent =
      formatNumber(report.income);

    $("expenses").textContent =
      formatNumber(report.expenses);

    $("taxRate").textContent = report.taxes;
    $("taxValue").textContent = report.taxes;

    $("inflation").textContent =
      report.inflation.toFixed(2);

    $("gameDay").textContent = Game.day;

    updateResources(report.resources);
  }

  // Главное меню
  $("startBtn").addEventListener("click", () => {
    showScreen("worldMenu");
  });

  $("newWorldBtn").addEventListener("click", () => {
    showScreen("countryMenu");
  });

  $("existingCountryBtn").addEventListener("click", () => {
    showScreen("existingCountryMenu");
  });

  $("createCountryBtn").addEventListener("click", () => {
    showScreen("createCountryMenu");
  });

  $("profileBtn").addEventListener("click", () => {
    showScreen("profileMenu");
  });

  $("settingsBtn").addEventListener("click", () => {
    showScreen("settingsMenu");
  });

  // Кнопки назад
  document.querySelectorAll("[data-back]").forEach(button => {
    button.addEventListener("click", () => {
      showScreen(button.dataset.back);
    });
  });

  // Создание государства
  $("saveCountryBtn").addEventListener("click", () => {
    const name = $("countryName").value.trim();
    const capital = $("capitalName").value.trim();

    if (!name || !capital) {
      alert("Заполни название страны и столицы!");
      return;
    }

    $("gameCountryName").textContent = name;
    $("gameCapital").textContent = capital;

    Game.day = 1;

    showScreen("gameScreen");
    updateEconomy();
  });

  // Изменение налогов
  $("taxSlider").addEventListener("input", event => {
    Economy.changeTaxes(event.target.value);
    updateEconomy();
  });

  // Следующий игровой день
  $("nextDayBtn").addEventListener("click", () => {
    if (Game.paused) return;

    Game.day++;

    Economy.processDay();

    updateEconomy();

    console.log("Day:", Game.day);
  });

  // Строительство фермы
  $("buildFarmBtn").addEventListener("click", () => {
    if (Economy.buildFarm()) {
      updateEconomy();
      alert("Ферма построена!");
    } else {
      alert("Недостаточно денег!");
    }
  });

  // Первоначальное обновление
  updateEconomy();

  console.log("BROKEN WORLD: economy connected.");

});

