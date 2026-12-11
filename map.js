
const WORLD_COUNTRIES = [
  "Аурелия", "Варкон", "Вердия", "Нордия", "Солария",
  "Эстория", "Меридия", "Дракония", "Лусария", "Тарвия",
  "Корвения", "Астория", "Вальтерия", "Рендалия", "Ордания",
  "Борея", "Северия", "Калдория", "Элдория", "Марения",
  "Террания", "Вестория", "Аркания", "Галерия", "Ферония",
  "Равения", "Монтрия", "Иллария", "Кастория", "Далмирия",
  "Норланд", "Вирения", "Сардания", "Элирия", "Тордания",
  "Белория", "Кардения", "Остравия", "Ливония", "Альтерия",
  "Романия", "Дестория", "Фалория", "Гравия", "Мордания",
  "Селестия", "Валория", "Керония", "Эрдания", "Талория"
];

const WORLD_COLORS = [
  "#2878d0", "#bd4141", "#31965c", "#a18a42",
  "#8757bd", "#298e9b", "#bd7041", "#6579b9"
];

function renderWorldMap() {
  const map = document.getElementById("gameMap");

  if (!map) return;

  map.innerHTML = "";

  const grid = document.createElement("div");

  grid.style.cssText = `
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 7px;
    width: 100%;
    padding: 10px;
  `;

  WORLD_COUNTRIES.forEach((name, index) => {
    const region = document.createElement("button");

    region.textContent = name;
    region.style.cssText = `
      min-height: 55px;
      padding: 5px;
      background: ${WORLD_COLORS[index % WORLD_COLORS.length]};
      border: 1px solid #ffffff55;
      border-radius: 5px;
      color: white;
      font-size: 10px;
      font-weight: bold;
      overflow-wrap: anywhere;
    `;

    region.addEventListener("click", () => {
      document.querySelectorAll(".world-region")
        .forEach(item => {
          item.style.outline = "none";
        });

      region.style.outline = "3px solid white";

      const info = document.getElementById("selectedRegion");

      if (info) {
        info.textContent = "Выбрана страна: " + name;
      }
    });

    region.classList.add("world-region");
    grid.appendChild(region);
  });

  map.style.display = "block";
  map.style.padding = "5px";
  map.innerHTML = "";
  map.appendChild(grid);

  const info = document.createElement("p");
  info.id = "selectedRegion";
  info.style.cssText = `
    text-align: center;
    padding: 12px;
    color: white;
  `;
  info.textContent = "Выбери страну на карте";

  map.appendChild(info);
}

renderWorldMap();

console.log("BROKEN WORLD: 50 countries loaded.");
