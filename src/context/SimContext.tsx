'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  CURRENT_SEMESTER_SUBJECTS,
  CurrentSubject,
  DEMO_AUTH_CREDENTIALS,
  DayOfWeek,
} from '@/data/seed';

interface ToastMessage {
  id: number;
  text: string;
  variant?: 'success' | 'info' | 'error';
}

interface SimContextValue {
  isAuthenticated: boolean;
  isHydrated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  subjects: CurrentSubject[];
  signConformity: (subjectId: string) => void;
  signSyllabus: (subjectId: string) => void;
  selectedDay: DayOfWeek;
  setSelectedDay: (day: DayOfWeek) => void;
  toast: ToastMessage | null;
  showToast: (text: string, variant?: 'success' | 'info' | 'error') => void;
  dismissToast: () => void;
}

const AUTH_SESSION_KEY = 'sim_itm_authenticated';
const SUBJECTS_STORAGE_KEY = 'sim_itm_subjects_state_v1';
const DAY_STORAGE_KEY = 'sim_itm_selected_day_v1';

const SimContext = createContext<SimContextValue | undefined>(undefined);

interface StoredSubjectPatch {
  conformitySigned: boolean;
  syllabusSignedDate: string | null;
}

export function SimProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [subjects, setSubjects] = useState<CurrentSubject[]>(CURRENT_SEMESTER_SUBJECTS);
  const [selectedDay, setSelectedDayState] = useState<DayOfWeek>('Martes');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      const auth = sessionStorage.getItem(AUTH_SESSION_KEY);
      if (auth === 'true') {
        setIsAuthenticated(true);
      }

      const rawSubjects = localStorage.getItem(SUBJECTS_STORAGE_KEY);
      if (rawSubjects) {
        const parsed: Record<string, StoredSubjectPatch> = JSON.parse(rawSubjects);
        setSubjects(
          CURRENT_SEMESTER_SUBJECTS.map((sub) => {
            const patch = parsed[sub.id];
            if (!patch) return sub;
            return {
              ...sub,
              conformitySigned: patch.conformitySigned,
              syllabusSignedDate: patch.syllabusSignedDate,
            };
          })
        );
      }

      const storedDay = localStorage.getItem(DAY_STORAGE_KEY) as DayOfWeek | null;
      if (
        storedDay &&
        ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'].includes(storedDay)
      ) {
        setSelectedDayState(storedDay);
      }
    } catch {
      // Ignore storage errors in restricted environments
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const persistSubjects = useCallback((nextSubjects: CurrentSubject[]) => {
    try {
      const patchMap: Record<string, StoredSubjectPatch> = {};
      for (const s of nextSubjects) {
        patchMap[s.id] = {
          conformitySigned: s.conformitySigned,
          syllabusSignedDate: s.syllabusSignedDate,
        };
      }
      localStorage.setItem(SUBJECTS_STORAGE_KEY, JSON.stringify(patchMap));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const showToast = useCallback(
    (text: string, variant: 'success' | 'info' | 'error' = 'success') => {
      const id = Date.now();
      setToast({ id, text, variant });
      setTimeout(() => {
        setToast((prev) => (prev && prev.id === id ? null : prev));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const login = useCallback((username: string, password: string): boolean => {
    const cleanUser = username.trim();
    if (
      cleanUser === DEMO_AUTH_CREDENTIALS.username &&
      password === DEMO_AUTH_CREDENTIALS.password
    ) {
      setIsAuthenticated(true);
      try {
        sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const signConformity = useCallback(
    (subjectId: string) => {
      setSubjects((prev) => {
        const updated = prev.map((sub) =>
          sub.id === subjectId ? { ...sub, conformitySigned: true } : sub
        );
        persistSubjects(updated);
        return updated;
      });
      showToast('Conforme con la calificación', 'success');
    },
    [persistSubjects, showToast]
  );

  const signSyllabus = useCallback(
    (subjectId: string) => {
      const today = '2026-12-15';
      setSubjects((prev) => {
        const updated = prev.map((sub) =>
          sub.id === subjectId ? { ...sub, syllabusSignedDate: today } : sub
        );
        persistSubjects(updated);
        return updated;
      });
      showToast('Firma de enterado registrada correctamente', 'success');
    },
    [persistSubjects, showToast]
  );

  const setSelectedDay = useCallback((day: DayOfWeek) => {
    setSelectedDayState(day);
    try {
      localStorage.setItem(DAY_STORAGE_KEY, day);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <SimContext.Provider
      value={{
        isAuthenticated,
        isHydrated,
        login,
        logout,
        subjects,
        signConformity,
        signSyllabus,
        selectedDay,
        setSelectedDay,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </SimContext.Provider>
  );
}

export function useSim() {
  const ctx = useContext(SimContext);
  if (!ctx) {
    throw new Error('useSim must be used within a SimProvider');
  }
  return ctx;
}
