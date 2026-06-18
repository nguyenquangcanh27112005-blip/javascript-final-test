// Bài 1: Tính giá sau giảm giá

function calculateDiscount(price, discountPercent) {

    let discount = price * discountPercent / 100;

    return price - discount;
}

console.log(calculateDiscount(100, 20));
console.log(calculateDiscount(500, 10));
console.log(calculateDiscount(1000, 5));