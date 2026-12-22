"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { ExamAttemptRecord, FlashcardRating, StudentProgress } from "@/types/learning";

const STORAGE_KEY = "bongolab_lenard_progress_v1";

const DEFAULT_PROGRESS: StudentProgress = {
  studentName: "Lenard Ivar Bongon Amundsen",
  mathExamDate: "2027-05-20",
  scienceExamDate: "2027-06-02",
  completedLessons: [],
  solvedQuestions: [],
  roadmapChecked: [],
  flashcardRatings: {},
  examAttempts: [],
  oralNotes: {},
  studyDays: [],
  xp: 0,
  theme: "light",
};

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function calculateStreak(studyDays: string[]): number {
  if (studyDays.length === 0) return 0;
  const uniqueSorted = Array.from(new Set(studyDays)).sort().reverse();
  const today = getTodayIso();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, "0")}-${String(yesterdayDate.getDate()).padStart(2, "0")}`;

  if (uniqueSorted[0] !== today && uniqueSorted[0] !== yesterday) {
    return 0;
  }

  let streak = 1;
  for (let i = 1; i < uniqueSorted.length; i++) {
    const prev = new Date(uniqueSorted[i - 1] + "T12:00:00");
    const curr = new Date(uniqueSorted[i] + "T12:00:00");
    const diffDays = Math.round((prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

interface ProgressContextValue {
  progress: StudentProgress;
  hydrated: boolean;
  streak: number;
  toggleLessonComplete: (key: string) => void;
  markQuestionSolved: (questionId: string) => void;
  toggleRoadmapTask: (taskId: string) => void;
  rateFlashcard: (cardId: string, rating: FlashcardRating) => void;
  addExamAttempt: (attempt: Omit<ExamAttemptRecord, "id" | "date">) => void;
  saveOralNote: (promptId: string, note: string) => void;
  updateExamDates: (mathDate: string, scienceDate: string) => void;
  toggleTheme: () => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => boolean;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<StudentProgress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StudentProgress>;
        setProgress({
          ...DEFAULT_PROGRESS,
          ...parsed,
        });
      }
    } catch {
      // Ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota issues
    }
    const root = document.documentElement;
    if (progress.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [progress, hydrated]);

  const touchStudyDay = (prev: StudentProgress): string[] => {
    const today = getTodayIso();
    return prev.studyDays.includes(today) ? prev.studyDays : [...prev.studyDays, today];
  };

  const toggleLessonComplete = useCallback((key: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(key);
      const completedLessons = exists
        ? prev.completedLessons.filter((item) => item !== key)
        : [...prev.completedLessons, key];
      return {
        ...prev,
        completedLessons,
        xp: exists ? Math.max(0, prev.xp - 50) : prev.xp + 50,
        studyDays: touchStudyDay(prev),
      };
    });
  }, []);

  const markQuestionSolved = useCallback((questionId: string) => {
    setProgress((prev) => {
      if (prev.solvedQuestions.includes(questionId)) return prev;
      return {
        ...prev,
        solvedQuestions: [...prev.solvedQuestions, questionId],
        xp: prev.xp + 20,
        studyDays: touchStudyDay(prev),
      };
    });
  }, []);

  const toggleRoadmapTask = useCallback((taskId: string) => {
    setProgress((prev) => {
      const exists = prev.roadmapChecked.includes(taskId);
      const roadmapChecked = exists
        ? prev.roadmapChecked.filter((id) => id !== taskId)
        : [...prev.roadmapChecked, taskId];
      return {
        ...prev,
        roadmapChecked,
        xp: exists ? Math.max(0, prev.xp - 25) : prev.xp + 25,
        studyDays: touchStudyDay(prev),
      };
    });
  }, []);

  const rateFlashcard = useCallback((cardId: string, rating: FlashcardRating) => {
    setProgress((prev) => {
      const firstTime = !prev.flashcardRatings[cardId];
      return {
        ...prev,
        flashcardRatings: {
          ...prev.flashcardRatings,
          [cardId]: rating,
        },
        xp: firstTime ? prev.xp + 10 : prev.xp + 2,
        studyDays: touchStudyDay(prev),
      };
    });
  }, []);

  const addExamAttempt = useCallback((attempt: Omit<ExamAttemptRecord, "id" | "date">) => {
    setProgress((prev) => ({
      ...prev,
      examAttempts: [
        {
          ...attempt,
          id: `exam-${Date.now()}`,
          date: new Date().toISOString(),
        },
        ...prev.examAttempts,
      ].slice(0, 30),
      xp: prev.xp + 100,
      studyDays: touchStudyDay(prev),
    }));
  }, []);

  const saveOralNote = useCallback((promptId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      oralNotes: {
        ...prev.oralNotes,
        [promptId]: note,
      },
      studyDays: touchStudyDay(prev),
    }));
  }, []);

  const updateExamDates = useCallback((mathDate: string, scienceDate: string) => {
    setProgress((prev) => ({
      ...prev,
      mathExamDate: mathDate,
      scienceExamDate: scienceDate,
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === "dark" ? "light" : "dark",
    }));
  }, []);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(progress, null, 2);
  }, [progress]);

  const importProgressJson = useCallback((raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw) as Partial<StudentProgress>;
      if (!parsed || typeof parsed !== "object") return false;
      setProgress({
        ...DEFAULT_PROGRESS,
        ...parsed,
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      theme: prev.theme,
    }));
  }, []);

  const streak = calculateStreak(progress.studyDays);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        hydrated,
        streak,
        toggleLessonComplete,
        markQuestionSolved,
        toggleRoadmapTask,
        rateFlashcard,
        addExamAttempt,
        saveOralNote,
        updateExamDates,
        toggleTheme,
        exportProgressJson,
        importProgressJson,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress må brukes innenfor ProgressProvider");
  }
  return ctx;
}
