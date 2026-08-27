let numbers = [10, 45, 23, 89, 56];
let largest = numbers[0];

for (let n of numbers) {
    if (n > largest) largest = n;
}

console.log(largest);