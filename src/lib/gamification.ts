const STORAGE_KEY = "fitness-coach-progress";

export interface Progress {
  totalMessages: number;
  currentLevel: number;
  lastActiveDate: string;
  streakDays: number;
}

export interface Level {
  level: number;
  title: string;
  threshold: number;
}

export const LEVELS: Level[] = [
  { level: 1, title: "Rookie", threshold: 0 },
  { level: 2, title: "Regular", threshold: 10 },
  { level: 3, title: "Committed", threshold: 25 },
  { level: 4, title: "Dedicated", threshold: 50 },
  { level: 5, title: "Iron Will", threshold: 100 },
];

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

function isYesterday(dateStr: string): boolean {
  if (!dateStr) return false;
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return false;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return date.toISOString().split("T")[0] === yesterday.toISOString().split("T")[0];
}

export function getProgress(): Progress {
  if (typeof window === "undefined") {
    return { totalMessages: 0, currentLevel: 1, lastActiveDate: "", streakDays: 0 };
  }

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { totalMessages: 0, currentLevel: 1, lastActiveDate: "", streakDays: 0 };
  }

  return JSON.parse(raw) as Progress;
}

function saveProgress(progress: Progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getLevelForMessages(count: number): Level {
  let result = LEVELS[0];
  for (const level of LEVELS) {
    if (count >= level.threshold) result = level;
  }
  return result;
}

export function getNextLevel(currentLevel: number): Level | null {
  return LEVELS.find((l) => l.level === currentLevel + 1) ?? null;
}

export function recordMessage(): { progress: Progress; leveledUp: boolean } {
  const progress = getProgress();
  const today = getToday();

  progress.totalMessages += 1;

  if (progress.lastActiveDate === today) {
    // same day, no streak change
  } else if (isYesterday(progress.lastActiveDate)) {
    progress.streakDays += 1;
  } else if (progress.lastActiveDate === "") {
    progress.streakDays = 1;
  } else {
    progress.streakDays = 1;
  }
  progress.lastActiveDate = today;

  const newLevel = getLevelForMessages(progress.totalMessages);
  const leveledUp = newLevel.level > progress.currentLevel;
  progress.currentLevel = newLevel.level;

  saveProgress(progress);
  return { progress, leveledUp };
}
