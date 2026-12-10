let resources = {
    shard: GAME_CONFIG.startingResources.shard,
    food: GAME_CONFIG.startingResources.food,
    wood: GAME_CONFIG.startingResources.wood,
    stone: GAME_CONFIG.startingResources.stone
};

let population = GAME_CONFIG.startingPopulation;
let territory = GAME_CONFIG.startingTerritories;

function startGame() {
    renderGame();
}

function renderGame() {
    document.getElementById("app").innerHTML = `
        <h1>BROKEN WORLD</h1>
        <h2>Моя империя</h2>

        <div class="country">
            <p>💎 Shard: ${resources.shard}</p>
            <p>🌾 Еда: ${resources.food}</p>
            <p>🪵 Дерево: ${resources.wood}</p>
            <p>🪨 Камень: ${resources.stone}</p>
            <p>👥 Население: ${population}</p>
            <p>🏰 Территории: ${territory}</p>
        </div>

        <h3>Экономика</h3>
        <button onclick="collectResources()">
            СОБРАТЬ РЕСУРСЫ
        </button>

        <button onclick="buildFarm()">
            ПОСТРОИТЬ ФЕРМУ (100 Shard)
        </button>
    `;
}

function collectResources() {
    resources.shard += GAME_CONFIG.economy.taxPerMinute;
    resources.food += GAME_CONFIG.economy.foodProduction;
    renderGame();
}

function buildFarm() {
    if (resources.shard < 100) {
        alert("Недостаточно Shard!");
        return;
    }

    resources.shard -= 100;
    resources.food += 50;

    renderGame();
}