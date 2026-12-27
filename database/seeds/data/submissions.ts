export const submissions = [
  {
    uuid: "01a1c5e3-1289-751b-9245-7729380c78a1",
    user_id: 1,
    assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79d9",
    submitted_code: "#include <string>",
    completed_at: null,
    result: null,
    score: null,
  },
  {
    uuid: "01a1c5e3-1289-751b-9245-7729380c78a2",
    user_id: 2,
    assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79d9",
    submitted_code: '#include <string> std::cout << " Hello World, Bob! "',
    completed_at: new Date(),
    result: null,
    score: null,
  },
] as const;
