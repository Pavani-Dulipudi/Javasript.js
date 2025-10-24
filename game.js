console.log("Guess my lucky NUMBER!");
const a = 3;
let b = Number(prompt("Enter your guess:"));

while (b !== a) {
  console.log("Try again ");
  b = Number(prompt("Enter your guess:"));
}
console.log("Yaaayyy 🎉 YOU did it!");
