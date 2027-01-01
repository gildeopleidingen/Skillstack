const topics = [
  { title: 'Basics', exercises: 4, status: 'completed', description: 'Get to know C++ and learn the building blocks of your first programs.', lessons: ['What is C++?', 'Your first program', 'Comments and output', 'Program structure'] },
  { title: 'Variables & Input', exercises: 5, status: 'completed', description: 'Store information in variables and let users interact with your programs.', lessons: ['Variables and data types', 'Working with numbers', 'Text and characters', 'User input with cin', 'Practice: personal profile'] },
  { title: 'Conditions', exercises: 5, status: 'current', description: 'Learn how to use if statements, else and logical operators to make decisions in your programs.', lessons: ['if and else statements', 'Comparison operators', 'Logical operators (&&, ||, !)', 'Nested conditions', 'Practice: make a decision'] },
  { title: 'Loops', exercises: 6, status: 'locked', description: 'Repeat actions efficiently with loops and learn when to use each loop type.', lessons: ['Why loops?', 'while loops', 'do-while loops', 'for loops', 'Break and continue', 'Practice: repetition'] },
  { title: 'Functions', exercises: 5, status: 'locked', description: 'Organize your code into reusable functions with parameters and return values.', lessons: ['What is a function?', 'Parameters', 'Return values', 'Scope', 'Practice: reusable code'] },
  { title: 'Arrays', exercises: 5, status: 'locked', description: 'Store related values together and access them with indexes.', lessons: ['Array basics', 'Indexes and elements', 'Looping through arrays', 'Changing values', 'Practice: score tracker'] }
];

const STORAGE_KEY = 'codefolioRacingRoadmapProgress_v2_initial';
let completedExercises = {};
try { completedExercises = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch { completedExercises = {}; }
let selectedTopic = 2;
let currentExercise = null;
let modalMode = 'topic';
let toastTimer;
let carAnimationFrame = null;
let currentCarPathLength = 0;

const $ = (selector) => document.querySelector(selector);
const roadmapStage = $('#roadmapStage');
const raceCar = $('#raceCar');
const mainRoadMotionPath = $('#mainRoadMotionPath');
const checkpointCoordinates = [
  { x: 423, y: 146 }, // Basics
  { x: 408, y: 246 }, // Variables & Input
  { x: 400, y: 350 }, // Conditions
  { x: 414, y: 462 }, // Loops
  { x: 449, y: 564 }, // Functions
  { x: 516, y: 662 }, // Arrays
  { x: 596, y: 820 }  // Finish gate
];
let checkpointPathLengths = [];

const modalBackdrop = $('#modalBackdrop');
const modalTitle = $('#modalTitle');
const modalDescription = $('#modalDescription');
const modalIcon = $('#modalIcon');
const modalEyebrow = $('#modalEyebrow');
const modalExerciseList = $('#modalExerciseList');
const modalProgressCount = $('#modalProgressCount');
const modalProgressBar = $('#modalProgressBar');
const modalAction = $('#modalAction');
const toast = $('#toast');

function keyFor(topicIndex, exerciseIndex) { return `${topicIndex}-${exerciseIndex}`; }
function exerciseIsDone(topicIndex, exerciseIndex) { return Boolean(completedExercises[keyFor(topicIndex, exerciseIndex)]); }
function topicDoneCount(topicIndex) { return topics[topicIndex].lessons.filter((_, i) => exerciseIsDone(topicIndex, i)).length; }
function topicAllDone(topicIndex) { return topicDoneCount(topicIndex) === topics[topicIndex].exercises; }
function isUnlocked(index) { return index <= 2 || topics.slice(0, index).every((_, i) => topicAllDone(i) || i < 2); }
function currentStatus(index) {
  if (index < 2 || topicAllDone(index)) return 'completed';
  if (index === 2 || (index > 2 && isUnlocked(index))) return 'current';
  return 'locked';
}
function activeRoadTopicIndex() {
  // Basics and Variables are shown as completed in this design. The car begins
  // at Conditions and advances one checkpoint after each newly completed topic.
  for (let index = 2; index < topics.length; index += 1) {
    if (!topicAllDone(index)) return index;
  }
  return topics.length;
}
function nearestPathLength(target) {
  if (!mainRoadMotionPath) return 0;
  const total = mainRoadMotionPath.getTotalLength();
  let bestLength = 0;
  let bestDistance = Infinity;
  const samples = Math.max(800, Math.ceil(total * 3));
  for (let sample = 0; sample <= samples; sample += 1) {
    const length = total * sample / samples;
    const point = mainRoadMotionPath.getPointAtLength(length);
    const dx = point.x - target.x;
    const dy = point.y - target.y;
    const distance = dx * dx + dy * dy;
    if (distance < bestDistance) {
      bestDistance = distance;
      bestLength = length;
    }
  }
  return bestLength;
}
function carPathLengthForCheckpoint(checkpointIndex) {
  const centerLength = checkpointPathLengths[checkpointIndex] ?? 0;
  // Park just past the checkpoint so the car is visible below the circular marker,
  // matching the original CodeFolio Racing reference instead of covering the node.
  if (checkpointIndex < topics.length) {
    return Math.min(mainRoadMotionPath.getTotalLength(), centerLength + 23);
  }
  // Stop just before the finish gate rather than underneath its label.
  return Math.max(0, centerLength - 20);
}
function carPoseAt(length) {
  const total = mainRoadMotionPath.getTotalLength();
  const clampedLength = Math.max(0, Math.min(total, length));
  const point = mainRoadMotionPath.getPointAtLength(clampedLength);
  const previous = mainRoadMotionPath.getPointAtLength(Math.max(0, clampedLength - 1.5));
  const next = mainRoadMotionPath.getPointAtLength(Math.min(total, clampedLength + 1.5));
  // Convert the tangent to screen pixels because this SVG stretches to the stage size.
  const dx = (next.x - previous.x) * (roadmapStage.clientWidth / 1000);
  const dy = (next.y - previous.y) * (roadmapStage.clientHeight / 900);
  // The CSS car's nose points up by default, so rotate it to match the road tangent.
  const angle = Math.atan2(dx, -dy) * 180 / Math.PI;
  return { x: point.x, y: point.y, angle };
}
function renderCarAtPathLength(length) {
  if (!mainRoadMotionPath || !roadmapStage || !raceCar) return;
  currentCarPathLength = length;
  const pose = carPoseAt(length);
  const stageWidth = roadmapStage.clientWidth;
  const stageHeight = roadmapStage.clientHeight;
  raceCar.style.left = `${pose.x / 1000 * stageWidth}px`;
  raceCar.style.top = `${pose.y / 900 * stageHeight}px`;
  raceCar.style.transform = `translate(-50%, -50%) rotate(${pose.angle}deg)`;
}
function driveCarToCheckpoint(checkpointIndex, onArrive) {
  const targetLength = carPathLengthForCheckpoint(checkpointIndex);
  if (typeof targetLength !== 'number') {
    onArrive?.();
    return;
  }
  if (carAnimationFrame !== null) cancelAnimationFrame(carAnimationFrame);
  const startLength = currentCarPathLength;
  const distance = targetLength - startLength;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || Math.abs(distance) < 1) {
    renderCarAtPathLength(targetLength);
    onArrive?.();
    return;
  }

  const duration = Math.max(850, Math.min(1900, Math.abs(distance) * 4));
  const startedAt = performance.now();
  raceCar.classList.add('is-driving');
  function frame(now) {
    const progress = Math.min(1, (now - startedAt) / duration);
    // Smooth start and finish so the car does not suddenly jerk into motion.
    const eased = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    renderCarAtPathLength(startLength + distance * eased);
    if (progress < 1) {
      carAnimationFrame = requestAnimationFrame(frame);
    } else {
      carAnimationFrame = null;
      raceCar.classList.remove('is-driving');
      renderCarAtPathLength(targetLength);
      onArrive?.();
    }
  }
  carAnimationFrame = requestAnimationFrame(frame);
}
function setupRoadCar() {
  if (!mainRoadMotionPath || !raceCar) return;
  checkpointPathLengths = checkpointCoordinates.map(nearestPathLength);
  const activeIndex = activeRoadTopicIndex();
  const startingCheckpoint = Math.min(activeIndex, topics.length);
  renderCarAtPathLength(carPathLengthForCheckpoint(startingCheckpoint));
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(completedExercises)); } catch { showToast('Progress could not be saved in this browser.'); }
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
function updateRoadmap() {
  document.querySelectorAll('.topic-stop').forEach((button) => {
    const index = Number(button.dataset.topic);
    const status = currentStatus(index);
    button.classList.remove('completed', 'current', 'locked');
    button.classList.add(status);
    button.setAttribute('aria-label', `${index + 1}. ${topics[index].title}, ${status}. Open topic`);
    const small = button.querySelector('.stop-card small');
    const count = topicDoneCount(index);
    small.textContent = `${topics[index].exercises} exercises${count ? ` · ${count} done` : ''}`;
    const nodeContent = button.querySelector('.stop-node > span');
    if (status === 'completed') {
      nodeContent.className = '';
      nodeContent.textContent = '✓';
    } else if (status === 'current') {
      nodeContent.className = 'node-core';
      nodeContent.textContent = '';
    } else {
      nodeContent.className = 'lock-icon';
      nodeContent.innerHTML = '<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M7.5 10V7.4a4.5 4.5 0 0 1 9 0V10"/><rect x="4.8" y="10" width="14.4" height="10.5" rx="2.1"/><path d="M12 14v2.8"/></svg>';
    }
  });
}
function openTopic(index) {
  if (index < 0 || index >= topics.length) return;
  const status = currentStatus(index);
  selectedTopic = index;
  currentExercise = null;
  modalMode = status === 'locked' ? 'locked' : 'topic';
  renderTopicModal(index, status === 'locked');
  modalBackdrop.hidden = false;
  document.body.classList.add('modal-open');
  $('#modalClose').focus();
}
function renderTopicModal(index, locked = false) {
  const topic = topics[index];
  const done = topicDoneCount(index);
  modalIcon.textContent = locked ? '🔒' : ['💡', '⌨️', '🔀', '🔁', '🧩', '📊'][index];
  modalEyebrow.textContent = locked ? 'CHECKPOINT LOCKED' : `TOPIC ${index + 1} · ${topic.exercises} EXERCISES`;
  modalTitle.textContent = topic.title;
  modalDescription.textContent = locked ? `This checkpoint is locked. Finish ${topics[index - 1]?.title || 'the previous topic'} to continue your journey.` : topic.description;
  modalProgressCount.textContent = `${done} / ${topic.exercises} exercises`;
  modalProgressBar.style.width = `${Math.round(done / topic.exercises * 100)}%`;
  modalExerciseList.innerHTML = '';
  topic.lessons.forEach((lesson, exerciseIndex) => {
    const doneAlready = exerciseIsDone(index, exerciseIndex);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `exercise-item${doneAlready ? ' done' : ''}`;
    button.disabled = locked;
    const check = document.createElement('span');
    check.className = 'exercise-check';
    check.textContent = doneAlready ? '✓' : '';
    const label = document.createElement('span');
    label.className = 'exercise-label';
    label.textContent = lesson;
    const tag = document.createElement('span');
    tag.className = 'exercise-tag';
    tag.textContent = doneAlready ? 'Completed' : `Exercise ${exerciseIndex + 1}`;
    button.append(check, label, tag);
    button.addEventListener('click', () => startExercise(index, exerciseIndex));
    modalExerciseList.appendChild(button);
  });
  modalAction.textContent = locked ? 'Got it ✓' : done === topic.exercises ? 'Topic completed ✓' : 'Start next exercise →';
  modalAction.disabled = locked || done === topic.exercises;
  modalAction.onclick = () => {
    if (locked) { closeModal(); return; }
    const next = topic.lessons.findIndex((_, i) => !exerciseIsDone(index, i));
    if (next >= 0) startExercise(index, next);
  };
}
function promptFor(topicIndex, exerciseIndex) {
  if (topicIndex === 2) return [
    'Imagine a variable named age. Write an if statement that prints "Adult" when age is 18 or higher.',
    'Which comparison operator checks whether score is greater than or equal to 50? Write one example.',
    'Write a condition that is true when temperature is above 20 AND it is not raining.',
    'Describe a situation where an if statement inside another if statement would be useful.',
    'A student passes when their score is at least 55. Write the condition for this rule.'
  ][exerciseIndex];
  return `Practise “${topics[topicIndex].lessons[exerciseIndex]}”. Write a short code example or explain how you would use it in a C++ program.`;
}
function startExercise(topicIndex, exerciseIndex) {
  selectedTopic = topicIndex;
  currentExercise = exerciseIndex;
  modalMode = 'exercise';
  const topic = topics[topicIndex];
  const done = topicDoneCount(topicIndex);
  modalIcon.textContent = '💻';
  modalEyebrow.textContent = `EXERCISE ${exerciseIndex + 1} OF ${topic.exercises}`;
  modalTitle.textContent = topic.lessons[exerciseIndex];
  modalDescription.textContent = 'Try the task below. This prototype records completion locally in your browser.';
  modalProgressCount.textContent = `${done} / ${topic.exercises} exercises`;
  modalProgressBar.style.width = `${Math.round(done / topic.exercises * 100)}%`;
  const prompt = document.createElement('div');
  prompt.className = 'exercise-prompt';
  const strong = document.createElement('strong');
  strong.textContent = 'Your task';
  const paragraph = document.createElement('p');
  paragraph.textContent = promptFor(topicIndex, exerciseIndex);
  const label = document.createElement('label');
  label.className = 'answer-label';
  label.htmlFor = 'exerciseAnswer';
  label.textContent = 'Your answer';
  const textarea = document.createElement('textarea');
  textarea.id = 'exerciseAnswer';
  textarea.rows = 3;
  textarea.placeholder = 'Write a short answer or code snippet…';
  textarea.spellcheck = false;
  const hint = document.createElement('div');
  hint.className = 'hint-text';
  hint.textContent = 'Demo only: your answer is not graded. Use the button below to test the progress feature.';
  prompt.append(strong, paragraph, label, textarea, hint);
  modalExerciseList.replaceChildren(prompt);
  modalAction.disabled = false;
  modalAction.textContent = 'Mark as completed ✓';
  modalAction.onclick = completeExercise;
}
function completeExercise() {
  if (currentExercise === null) return;
  const topicIndex = selectedTopic;
  const roadTopicBeforeCompletion = activeRoadTopicIndex();
  const wasTopicCompleted = topicAllDone(topicIndex);
  completedExercises[keyFor(topicIndex, currentExercise)] = true;
  persist();
  const isTopicNowCompleted = topicAllDone(topicIndex);
  const newlyCompleted = !wasTopicCompleted && isTopicNowCompleted;
  const shouldDriveCar = newlyCompleted && topicIndex === roadTopicBeforeCompletion;
  currentExercise = null;

  // Keep the page at the top if it was opened from an old #roadmap URL.
  if (window.location.hash === '#roadmap') {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    window.scrollTo(0, 0);
  }

  updateRoadmap();
  if (newlyCompleted) {
    closeModal();
    const nextCheckpoint = Math.min(topicIndex + 1, topics.length);
    if (shouldDriveCar) {
      showToast(`${topics[topicIndex].title} completed! Your car is on the move…`);
      driveCarToCheckpoint(nextCheckpoint, () => {
        if (nextCheckpoint < topics.length) {
          showToast(`${topics[topicIndex + 1].title} unlocked!`);
        } else {
          showToast('C++ roadmap completed! You reached the finish line.');
        }
      });
    } else {
      showToast(`${topics[topicIndex].title} completed!`);
    }
  } else {
    renderTopicModal(topicIndex, false);
    showToast('Exercise marked as completed.');
  }
}
function closeModal() {
  modalBackdrop.hidden = true;
  document.body.classList.remove('modal-open');
  currentExercise = null;
}

// Only the C++ Roadmap is an active sidebar destination in this prototype.
$('#cppRoadmap').addEventListener('click', () => {
  history.replaceState(null, '', window.location.pathname + window.location.search);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('.topic-stop').forEach((button) => button.addEventListener('click', () => openTopic(Number(button.dataset.topic))));
$('#startButton').addEventListener('click', () => openTopic(0));
$('#finishButton').addEventListener('click', () => {
  if (topics.every((_, i) => topicAllDone(i))) showToast('You crossed the finish line! C++ roadmap completed.');
  else showToast('The finish line is waiting. Complete the checkpoints to reach it.');
});
$('#knowledgeButton').addEventListener('click', () => {
  selectedTopic = 2;
  modalMode = 'knowledge';
  currentExercise = null;
  renderTopicModal(2, false);
  modalEyebrow.textContent = 'FINAL CHALLENGE';
  modalTitle.textContent = 'Knowledge Check';
  modalIcon.textContent = '🧠';
  modalDescription.textContent = 'Prove your knowledge of conditions with a bigger challenge.';
  modalAction.textContent = 'Start challenge →';
  modalAction.disabled = false;
  modalAction.onclick = () => startExercise(2, Math.min(topicDoneCount(2), topics[2].lessons.length - 1));
  modalBackdrop.hidden = false;
  document.body.classList.add('modal-open');
});
$('#mobileMenu').addEventListener('click', () => {
  const opened = $('#sidebar').classList.toggle('open');
  $('#sidebarScrim').classList.toggle('visible', opened);
  $('#mobileMenu').setAttribute('aria-expanded', String(opened));
});
$('#sidebarScrim').addEventListener('click', () => {
  $('#sidebar').classList.remove('open');
  $('#sidebarScrim').classList.remove('visible');
  $('#mobileMenu').setAttribute('aria-expanded', 'false');
});
$('#modalClose').addEventListener('click', closeModal);
$('#modalBack').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (event) => { if (event.target === modalBackdrop) closeModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !modalBackdrop.hidden) closeModal(); });

// When the page is opened from a previous #roadmap URL, clear the fragment so the sticky header stays above the whole map.
if (window.location.hash === '#roadmap') {
  history.replaceState(null, '', window.location.pathname + window.location.search);
  window.scrollTo(0, 0);
}
updateRoadmap();
setupRoadCar();

window.addEventListener('resize', () => {
  // Reproject the same path position to the resized roadmap stage.
  if (carAnimationFrame === null) renderCarAtPathLength(currentCarPathLength);
});
