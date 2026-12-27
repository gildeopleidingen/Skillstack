
export const quests = [
  {
    uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
    name: "Hello programmer quest",
    slug: "hello-programmer",
  },
  {
    uuid: "e1a1c5e3-1289-751b-9245-7729380c79f7",
    name: "Python foundations",
    slug: "python-foundations",
  },
  {
    uuid: "e1a1c5e3-1289-751b-9245-7729380c79f6",
    name: "JavaScript essentials",
    slug: "javascript-essentials",
  },
  {
    uuid: "e1a1c5e3-1289-751b-9245-7729380c79f5",
    name: "Modern web with TypeScript",
    slug: "typescript-web",
  },
  {
    uuid: "e1a1c5e3-1289-751b-9245-7729380c79f4",
    name: "Programming fundamentals",
    slug: "programming-fundamentals",
  },
] as const;

export const questTech = [
  ["e1a1c5e3-1289-751b-9245-7729380c79f8", "python"],
  ["e1a1c5e3-1289-751b-9245-7729380c79f8", "cpp"],
  ["e1a1c5e3-1289-751b-9245-7729380c79f7", "python"],
  ["e1a1c5e3-1289-751b-9245-7729380c79f6", "javascript"],
  ["e1a1c5e3-1289-751b-9245-7729380c79f5", "javascript"],
  ["e1a1c5e3-1289-751b-9245-7729380c79f5", "typescript"],
  ["e1a1c5e3-1289-751b-9245-7729380c79f4", "Programming Fundamentals"],
] as const;

export const questNodes = [
  ["7901", null, 1, "section", "Getting started", null],
  ["7902", "7901", 1, "lesson", "What is programming?", null],
  ["7903", "7901", 2, "assignment", "Say hello to the world", "79f9"],
  ["7904", null, 2, "section", "Core concepts", null],
  ["7905", "7904", 1, "section", "Working with strings", null],
  ["7906", "7905", 1, "assignment", "Build an A1Z26 cipher", "79d8"],
  ["7907", "7904", 2, "assignment", "Print Hello World in C++", "79d9"],
  ["7908", null, 3, "section", "Final challenge", null],
  ["7909", "7908", 1, "assignment", "Build a password vault", "79aa"],
  ["7910", null, 1, "section", "Start here", null],
  ["7911", "7910", 1, "assignment", "Say hello to the world", "79f9"],
  ["7912", null, 2, "section", "Text processing", null],
  ["7913", "7912", 1, "assignment", "Build an A1Z26 cipher", "79d8"],
] as const;

const helloQuest = "e1a1c5e3-1289-751b-9245-7729380c79f8";
const pythonQuest = "e1a1c5e3-1289-751b-9245-7729380c79f7";

export const tracks = [
  {
    uuid: "e1a1c5e2-1289-751b-9245-7729380c79f8",
    name: "Hello programmer lvl1",
    quest_uuid: helloQuest,
    order: 1,
  },
  {
    uuid: "e1a1c5e2-1289-751b-9245-7729380c79f9",
    name: "Hello programmer lvl2",
    quest_uuid: helloQuest,
    order: 2,
  },
] as const;

export const paths = [
  {
    uuid: "c4a1c5e2-1289-751b-9245-7729380c79f9",
    track_uuid: "e1a1c5e2-1289-751b-9245-7729380c79f8",
    assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79d9",
    order: 1,
  },
  {
    uuid: "c4a1c5e2-1289-751b-9245-7729380c79f8",
    track_uuid: "e1a1c5e2-1289-751b-9245-7729380c79f8",
    assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79d8",
    order: 2,
  },
] as const;

export { helloQuest, pythonQuest };

