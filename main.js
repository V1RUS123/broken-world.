
// BROKEN WORLD — MAIN SYSTEM

window.addEventListener("DOMContentLoaded", () => {

  console.log("BROKEN WORLD: game started.");

  // Проверка экономики
  if (typeof Economy === "undefined") {
    console.error("Economy system not found!");
    return;
  }

  // Игровое время
  const Game = {
    day: 1,
    paused: false,

    nextDay() {
      if (this.paused) return;

      this.day++;

      const report = Economy.processDay();

      console.log("DAY:", this.day);
      console.log("ECONOMY:", report);

      updateGame();
    },

    pause() {
      this.paused = true;
    },

    resume() {
      this.paused = false;
    }
  };

  // Обновление состояния игры
  function updateGame() {
    const report = Economy.getReport();

    console.log("Treasury:", report.treasury);
    console.log("Population:", report.population);
    console.log("Income:", report.income);
    console.log("Expenses:", report.expenses);
  }

  // Делаем доступными для других систем
  window.Game = Game;
  window.updateGame = updateGame;

  updateGame();

});
