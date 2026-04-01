// Exercise 6
// ----------
// GOAL: Set buttonLabel to "Out of Stock" when stock is 0,
//       and "Add to Cart" when stock is greater than 0.
// The ternary is syntactically correct but the logic is wrong.
// Find and fix the bug.

const stock = 0;

//const buttonLabel = stock > 0 ? "Out of Stock" : "Add to Cart";  // BUG: สลับกัน
const buttonLabel = stock > 0 ? "Add to Cart" : "Out of Stock";
console.log(buttonLabel);

// Fix:
// BUG: Ternary values were swapped. When stock > 0 should show "Add to Cart", not "Out of Stock".
// Ternary โครงสร้าง: เงื่อนไข ? ค่าถ้าจริง : ค่าถ้าเท็จ
