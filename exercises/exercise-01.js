// Exercise 1
// ----------
// GOAL: Log "In stock" if stockStatus is "available", otherwise log "Out of stock".
// There is one bug on the if condition line. Find and fix it.

const stockStatus = "available";

//if (stockStatus = "available") {  // BUG: = คือกำหนดค่า ไม่ใช่เปรียบเทียบ
if (stockStatus === "available") {
  console.log("In stock");
} else {
  console.log("Out of stock");
}

// Fix:
// BUG: '=' is assignment. Changed to '===' for comparison.
