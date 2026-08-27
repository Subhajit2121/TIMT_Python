let prices = [1000, 2500, 500, 4000, 1500];

let total = prices
    .filter(p => p > 1000)
    .map(p => p * 0.9)
    .reduce((sum, p) => sum + p, 0);

console.log(total);