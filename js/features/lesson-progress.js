import { module01Lessons } from '../data/module-01-lessons.js';

export function getModule01LessonId(index) {
  return `module-01-lesson-${String(index + 1).padStart(2, '0')}`;
}

export function isModule01LessonComplete(state, lessonId) {
  return Boolean(state)
    && Array.isArray(state.completed)
    && state.completed.includes(lessonId)
    && Array.isArray(state.readLessons)
    && state.readLessons.includes(lessonId)
    && Array.isArray(state.passedQuizzes)
    && state.passedQuizzes.includes(lessonId);
}

export function isModule01LessonUnlocked(state, index) {
  if (!Number.isInteger(index) || index < 0 || index >= module01Lessons.length) return false;
  return index === 0 || isModule01LessonComplete(state, getModule01LessonId(index - 1));
}

export function isModule01Complete(state) {
  return module01Lessons.every((_, index) => isModule01LessonComplete(state, getModule01LessonId(index)));
}

export function getModule01ResumeLessonIndex(state) {
  const index = module01Lessons.findIndex((_, lessonIndex) =>
    !isModule01LessonComplete(state, getModule01LessonId(lessonIndex)));
  return index === -1 ? module01Lessons.length - 1 : index;
}
