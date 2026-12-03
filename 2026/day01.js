var inputs = require("./day01Input.json");
(function main() {
  const NUMBERS_WANTED = 3;

  const map = new Map();

  for (const num of inputs.numbers) {
    const existing = map.get(num);
    map.set(num, existing ? existing + 1 : 1);
  }

  const mostFrequent = new Map([...map.entries()].sort((a, b) => b[1] - a[1]));
  const leastFrequent = new Map([...map.entries()].sort((a, b) => a[1] - b[1]));

  console.log("Most frequent 3:");
  const mfIterator = mostFrequent.keys();
  for (var i = 0; i < NUMBERS_WANTED; i++) {
    console.log(mfIterator.next().value);
  }

  console.log("Least frequent 3:");
  const lfIterator = leastFrequent.keys();
  for (var i = 0; i < NUMBERS_WANTED; i++) {
    console.log(lfIterator.next().value);
  }
})();
