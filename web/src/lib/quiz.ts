import { EXPRESSIONS, type Bottle } from "../types";

export interface LocalQuizQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

// Deterministic pseudo-random so quizzes are stable per flight.
function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

// Generate a small MCQ set from the flight's bottles. Mirrors what the backend
// quiz-generate Lambda will do with Claude — here it's rule-based and offline.
export function buildQuiz(bottles: Bottle[]): LocalQuizQuestion[] {
  const qs: LocalQuizQuestion[] = [];
  if (bottles.length < 2) return qs;

  // Q1: which style is this bottle?
  const styleOf = (b: Bottle) => (b.style ?? b.expression) as string;
  const types = [...new Set(bottles.map(styleOf))];
  if (types.length > 1) {
    const target = pick(bottles, 0);
    qs.push({
      id: "q-style",
      text: `Which style is ${target.name}?`,
      options: dedupe([
        styleOf(target),
        ...EXPRESSIONS,
      ].filter((s) => s !== styleOf(target))).slice(0, 3).concat(styleOf(target)),
      correctIndex: -1,
      explanation: `${target.name} is listed as ${styleOf(target)}.`,
    });
    fixIndex(qs[qs.length - 1], styleOf(target));
  }

  // Q2: Region match for a specific bottle
  const regionBottle = pick(bottles, 1);
  qs.push({
    id: "q-region",
    text: `Which region is ${regionBottle.name} from?`,
    options: dedupe([
      regionBottle.region ?? "",
      ...bottles.filter((b) => b.region !== regionBottle.region).map((b) => b.region ?? ""),
      "Speyside, Scotland",
      "Islay, Scotland",
      "Highland, Scotland",
    ].filter(Boolean)).slice(0, 4),
    correctIndex: -1,
    explanation: `${regionBottle.name} comes from ${regionBottle.region}.`,
  });
  fixIndex(qs[qs.length - 1], regionBottle.region ?? "");

  // Q3 + Q4: two rules every Scotch drinker should know
  qs.push({
    id: "q-age",
    text: "What is the minimum time Scotch whisky must mature in oak?",
    options: ["1 year", "3 years", "8 years", "12 years"],
    correctIndex: 1,
    explanation: "By law Scotch matures at least 3 years, in oak casks, in Scotland.",
  });
  qs.push({
    id: "q-grain",
    text: "Which grain goes into a single malt Scotch?",
    options: ["Corn", "Rye", "Malted barley", "Wheat"],
    correctIndex: 2,
    explanation: "Single malt is made only from malted barley, in pot stills, at one distillery.",
  });

  // Q5: ABV of the flight's strongest
  const strongest = [...bottles].sort((a, b) => b.abv - a.abv)[0];
  qs.push({
    id: "q-abv",
    text: `Which pour has the highest alcohol (${strongest.abv}%)?`,
    options: shuffle(bottles.map((b) => b.name), 2),
    correctIndex: -1,
    explanation: `${strongest.name} is ${strongest.abv}% ABV.`,
  });
  fixIndex(qs[qs.length - 1], strongest.name);

  return qs.slice(0, 5);
}

function shuffle(arr: string[], seed: number): string[] {
  const a = dedupe(arr).slice(0, 4);
  const rot = seed % a.length;
  return [...a.slice(rot), ...a.slice(0, rot)];
}
function dedupe(arr: string[]): string[] {
  return Array.from(new Set(arr));
}
function fixIndex(q: LocalQuizQuestion, answer: string) {
  const i = q.options.indexOf(answer);
  q.correctIndex = i === -1 ? 0 : i;
  if (i === -1) q.options[0] = answer;
}
