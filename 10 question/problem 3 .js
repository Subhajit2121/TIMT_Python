function calculateTotal(price, quantity, discount) {
    let subtotal = price * quantity;
    let discountAmount = subtotal * discount / 100;
    let finalAmount = subtotal - discountAmount;
    return finalAmount;
}

console.log(calculateTotal(500, 2, 10));