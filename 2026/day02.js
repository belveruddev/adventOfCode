var inputs = require("./day02Input.json");

const MAP_PHRASE = "roygbv";
const charPositions = new Map();
for (var i = 0; i < MAP_PHRASE.length; i++) {
  charPositions.set(MAP_PHRASE[i], i + 1);
}

(function main() {
  var currentLetter = "r";
  var distance = 0;

  for (const c of inputs.program) {
    distance += rotateMaphPhrase(currentLetter, c);
    currentLetter = c;
  }
  console.log(distance);
})();

function rotateMaphPhrase(start, end) {
  if (start === end) {
    return MAP_PHRASE.length;
  }
  const endPos = charPositions.get(end);
  const startPos = charPositions.get(start);
  return startPos > endPos
    ? endPos + (MAP_PHRASE.length - startPos)
    : endPos - startPos;
}
