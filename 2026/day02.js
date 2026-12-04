var inputs = require("./day02Input.json");

const testPrograms = ["vrvbvg", "groovyyoyo", "roygbvroygbvroygbv"];
const MAP_PHRASE = "roygbv";
const charPositions = new Map();
for (var i = 0; i < MAP_PHRASE.length; i++) {
  charPositions.set(MAP_PHRASE[i], i + 1);
}

(function main() {
  const program = inputs.program;
  console.log("Original program distance:" + getDistance(program));

  //   for (let i = 0; i < testPrograms.length; i++) {
  //     const testProgram = testPrograms[i];
  //     const optTestProgram = optimalProgram(mapProgram(testProgram));
  //     console.log("OPTIMAL TEST PROGRAM " + (i + 1) + ": " + optTestProgram);
  //     console.log(
  //       "OPTIMAL TEST PROGRAM " +
  //         (i + 1) +
  //         " DISTANCE: " +
  //         getDistance(optTestProgram),
  //     );
  //   }

  const optProgram = optimalProgram(mapProgram(program));
  console.log("Optimal program distance:" + getDistance(optProgram));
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

function getDistance(program) {
  var currentLetter = "r";
  var distance = 0;

  for (const c of program) {
    distance += rotateMaphPhrase(currentLetter, c);
    currentLetter = c;
  }
  return distance;
}

function mapProgram(program) {
  const mappedProgram = new Map();
  for (var i = 0; i < program.length; i++) {
    const letter = program[i];
    const existing = mappedProgram.get(letter);
    mappedProgram.set(letter, existing ? existing + 1 : 1);
  }
  return mappedProgram;
}

function getOptimalLetter(currLetter, program) {
  for (var i = 0; i < MAP_PHRASE.length; i++) {
    const mapPos = charPositions.get(currLetter) - i - 1;
    const letter = MAP_PHRASE[mapPos < 0 ? MAP_PHRASE.length + mapPos : mapPos];
    if (program.has(letter)) {
      return letter;
    }
  }
}

function optimalProgram(programMap) {
  let currentLetter = "r";
  let optimalProgram = "";

  while (programMap.size > 0) {
    let optimalLetter = getOptimalLetter(currentLetter, programMap);
    const optimalLetterCount = programMap.get(optimalLetter);
    if (!optimalLetter) {
      return optimalProgram;
    }
    if (optimalLetter === currentLetter) {
      optimalProgram += optimalLetter.repeat(optimalLetterCount);
      programMap.delete(optimalLetter);
      continue;
    } else {
      optimalProgram += optimalLetter;
      optimalLetterCount === 1
        ? programMap.delete(optimalLetter)
        : programMap.set(optimalLetter, optimalLetterCount - 1);
      currentLetter = optimalLetter;
    }
  }
  return optimalProgram;
}
