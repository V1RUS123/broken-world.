function startGame() {
    const app = document.getElementById("app");

    app.innerHTML = `
        <h1>BROKEN WORLD</h1>
        <h2>Создание империи</h2>
        <p>Добро пожаловать в новый мир!</p>

        <div class="country">
            <p>💰 Казна: 1000 Shard</p>
            <p>🌾 Еда: 500</p>
            <p>👥 Население: 100</p>
            <p>🏰 Территория: 1</p>
        </div>

        <button onclick="collectResources()">
            СОБРАТЬ РЕСУРСЫ
        </button>
    `;
}

function collectResources() {
    alert("Ресурсы успешно собраны!");
}