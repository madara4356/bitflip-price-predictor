class PatternMatcher {
  constructor() {
    this.history = [];
    this.maxHistory = 100;
  }

  addPrice(price, timestamp = Date.now()) {
    this.history.push({ price, timestamp });
    if (this.history.length > this.maxHistory) this.history.shift();
  }

  predictNextPrice() {
    if (this.history.length < 3) return null;

    const lastPrice = this.history[this.history.length - 1].price;
    const prevPrice = this.history[this.history.length - 2].price;
    const change = lastPrice - prevPrice;

    return {
      predictedPrice: (lastPrice + change).toFixed(2),
      recommendation: change > 0 ? 'UP' : 'DOWN'
    };
  }
}

module.exports = PatternMatcher;