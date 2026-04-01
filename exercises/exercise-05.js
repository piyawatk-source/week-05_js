// Exercise 5
// ----------
// GOAL: Assign salePrice to displayPrice when isOnSale is true,
//       otherwise assign originalPrice.
// The code has a syntax error. Find and fix it.

const isOnSale = true;
const salePrice = 29.99;
const originalPrice = 49.99;

//const displayPrice = isOnSale ? salePrice originalPrice;  // BUG: ขาด :
const displayPrice = isOnSale ? salePrice : originalPrice;
console.log("Price: $" + displayPrice);

// Fix:
// BUG: Missing ':' in ternary operator. Structure is condition ? ifTrue : ifFalse
// Ternary มีโครงสร้างตายตัวคือ: เงื่อนไข ? ค่าถ้าจริง : ค่าถ้าเท็จ // ต้องมีทั้ง ? และ : เสมอ
