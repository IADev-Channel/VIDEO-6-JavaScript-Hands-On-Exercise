# JavaScript Hands-On Exercises — IA Dev (Video 6)

Practical JavaScript examples for beginners using **Node.js**. This repository contains all the exercises demonstrated in IA Dev’s **Video 6 – JavaScript Hands-On Exercise**, continuing from the previous video on **JavaScript: Past · Present · Future**.

---

## 📌 Overview

This project is designed to help beginners practice the fundamentals of JavaScript step by step. All exercises run using **Node.js**, and one optional example runs in the browser.

---

## 🧰 Requirements

* **Node.js (LTS recommended)**
* A code editor like VS Code

To verify Node installation:

```bash
node -v
npm -v
```

---

## 📁 Folder Structure

```
/exercises
  hello.js
  basics.js
  functions.js
  max-number.js
  loops.js
  calculator.js
  browser-example.html
```

---

## 🧠 What You Will Learn

* Running JavaScript with Node.js
* Variables and basic arithmetic
* Using functions and return values
* Conditional logic (if/else & ternary)
* Loops and arrays
* Building small JS utilities
* A mini calculator project
* Basic DOM interaction (browser example)

---

## 📝 Exercises Included

### 1. **hello.js**

Your first JavaScript program.

```js
console.log("Hello Devchitect!");
```

### 2. **basics.js**

Working with variables and math.

```js
let price = 1200;
let tax = price * 0.16;
let total = price + tax;
console.log(total);
```

### 3. **functions.js**

Simple function usage.

```js
function greet(name) {
  return `Hello ${name}`;
}
console.log(greet("Devchitect"));
```

### 4. **max-number.js**

Mini challenge using conditionals.

```js
function max(a, b) {
  return a > b ? a : b;
}
```

### 5. **loops.js**

Array iteration.

```js
const scores = [85, 90, 78];
for (let score of scores) console.log(score);
```

### 6. **calculator.js**

A small real-world logic project.

```js
function calc(a, b, op) {
  switch (op) {
    case "add": return a + b;
    case "sub": return a - b;
    case "mul": return a * b;
    case "div": return b !== 0 ? a / b : "Cannot divide";
    default: return "Unknown op";
  }
}
```

### 7. **browser-example.html**

Basic DOM scripting.

```html
<button onclick="alert('Clicked!')">Click Me</button>
```

---

## 🎥 Related Video

This repository supports **IA Dev – Video 6: JavaScript Hands-On Exercise**.
It continues directly from:
**JavaScript: Past · Present · Future (Video 5)**

---

## 🤝 Contribute

Feel free to fork, modify, and submit improvements or your own exercises.

---

## ⭐ Support the Channel

If you find this helpful, support IA Dev by liking, sharing, and subscribing on YouTube.

---

**Built with ❤️ for Devchitects learning JavaScript the right way.**
