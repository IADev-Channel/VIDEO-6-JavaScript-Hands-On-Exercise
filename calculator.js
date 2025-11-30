function calc(a, b, op) {
  switch (op) {
    case "add":
      return a + b;
    case "sub":
      return a - b;
    case "mul":
      return a * b;
    case "div":
      return b !== 0 ? a / b : "Cannot divide";
    default:
      return "Unknown op";
  }
}

console.log(calc(3, 5, "add"));
console.log(calc(3, 2, "sub"));
console.log(calc(10, 2, "mul"));
console.log(calc(15, 5, "div"));
console.log(calc(25, 0, "div"));
