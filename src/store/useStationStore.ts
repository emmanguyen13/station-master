import { useState, useCallback } from 'react';
import { HandoutData, ExtractedLesson, GradeLevel, ThemeStyle, WorkflowStep } from '../types/station';
import { analyzeLesson, extractTextFromImage, buildHandout } from '../utils/stationApi';

const HISTORY_KEY = 'station_master_history';

function loadHistory(): HandoutData[] {
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveHistory(history: HandoutData[]): void {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function useStationStore() {
  const [step, setStep] = useState<WorkflowStep>('input');
  const [extractedLesson, setExtractedLesson] = useState<ExtractedLesson | null>(null);
  const [handout, setHandout] = useState<HandoutData | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<ThemeStyle>('ghibli');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>('3');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HandoutData[]>(loadHistory);

  const analyze = useCallback(async (
    text: string,
    grade: GradeLevel,
    apiKey: string,
    imageBase64?: string
  ) => {
    setIsLoading(true);
    setError(null);
    setStep('analyzing');

    try {
      let inputText = text;
      if (imageBase64 && !text.trim()) {
        inputText = await extractTextFromImage(imageBase64, apiKey);
      }

      if (!inputText.trim()) {
        throw new Error('Please provide lesson content (text or image).');
      }

      const lesson = await analyzeLesson(inputText, grade, apiKey);
      setExtractedLesson(lesson);
      setGradeLevel(grade);

      // Auto-build handout with default theme
      const newHandout = buildHandout(lesson, grade, selectedTheme);
      setHandout(newHandout);
      setStep('preview');
    } catch (err: any) {
      setError(err.message || 'Analysis failed. Please try again.');
      setStep('input');
    } finally {
      setIsLoading(false);
    }
  }, [selectedTheme]);

  const changeTheme = useCallback((theme: ThemeStyle) => {
    setSelectedTheme(theme);
    if (extractedLesson) {
      const newHandout = buildHandout(extractedLesson, gradeLevel, theme);
      setHandout(newHandout);
    }
  }, [extractedLesson, gradeLevel]);

  const saveHandout = useCallback(() => {
    if (!handout) return;
    const updated = [handout, ...history.filter(h => h.id !== handout.id)].slice(0, 20);
    setHistory(updated);
    saveHistory(updated);
  }, [handout, history]);

  const deleteHandout = useCallback((id: string) => {
    const updated = history.filter(h => h.id !== id);
    setHistory(updated);
    saveHistory(updated);
  }, [history]);

  const loadHandout = useCallback((data: HandoutData) => {
    setHandout(data);
    setSelectedTheme(data.theme);
    setGradeLevel(data.gradeLevel);
    setStep('preview');
  }, []);

  const reset = useCallback(() => {
    setStep('input');
    setExtractedLesson(null);
    setHandout(null);
    setError(null);
    setIsLoading(false);
  }, []);

  return {
    step,
    setStep,
    extractedLesson,
    handout,
    selectedTheme,
    gradeLevel,
    error,
    isLoading,
    history,
    analyze,
    changeTheme,
    saveHandout,
    deleteHandout,
    loadHandout,
    reset,
  };
}
