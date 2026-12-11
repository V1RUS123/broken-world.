
const Economy = {
  treasury: 10000,
  population: 1000000,

  taxRate: 15,
  inflation: 2,

  resources: {
    food: 5000,
    wood: 3000,
    stone: 2500,
    metal: 1500,
    oil: 1000,
    gas: 1000,
    uranium: 100
  },

  income: 0,
  expenses: 0,

  production: {
    food: 500,
    wood: 200,
    stone: 150,
    metal: 100,
    oil: 80,
    gas: 70,
    uranium: 5
  },

  history: [],

  calculateTaxes() {
    return Math.floor(
      this.population * this.taxRate / 1000
    );
  },

  calculateIncome() {
    return this.calculateTaxes();
  },

  calculateExpenses() {
    return Math.floor(this.population * 0.003);
  },

  processDay() {
    const income = this.calculateIncome();
    const expenses = this.calculateExpenses();

    this.income = income;
    this.expenses = expenses;

    this.treasury += income - expenses;

    for (const resource in this.production) {
      this.resources[resource] += this.production[resource];
    }

    this.inflation +=
      this.treasury < 0 ? 0.2 : -0.01;

    this.inflation = Math.max(
      0,
      Math.min(100, this.inflation)
    );

    this.history.push({
      income,
      expenses,
      balance: this.treasury
    });

    if (this.history.length > 30) {
      this.history.shift();
    }

    return this.getReport();
  },

  changeTaxes(value) {
    this.taxRate = Math.max(
      0,
      Math.min(50, Number(value))
    );
  },

  buildFarm() {
    const price = 500;

    if (this.treasury < price) {
      return false;
    }

    this.treasury -= price;
    this.production.food += 100;

    return true;
  },

  getReport() {
    return {
      treasury: this.treasury,
      population: this.population,
      taxes: this.taxRate,
      income: this.income,
      expenses: this.expenses,
      inflation: this.inflation,
      resources: { ...this.resources }
    };
  }
};

console.log("BROKEN WORLD: economy loaded.");
