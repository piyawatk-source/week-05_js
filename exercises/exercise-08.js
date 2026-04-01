// Exercise 8 — Refactor
// ---------------------
// GOAL: The if...else below works correctly. Rewrite it as a single ternary
//       expression that assigns the value to shippingLabel.
// Hint: you only need one line to replace the entire if...else block.

const cartTotal = 1200;

// if...else
// if (cartTotal >= 1000) {
//   shippingLabel = "FREE";
// } else {
//   shippingLabel = "$9.99";
// }

// Fix: เขียนใหม่เป็น ternary บรรทัดเดียว
const shippingLabel = cartTotal >= 1000 ? "FREE" : "$9.99";

console.log("Shipping: " + shippingLabel);

// Fix:
// Refactored if...else into a single ternary expression.
// condition: cartTotal >= 1000 | ifTrue: "FREE" | ifFalse: "$9.99"
// ต่ละ branch มีแค่ ค่าเดียว → ternary, ถ้ามี หลายบรรทัด → if...else
