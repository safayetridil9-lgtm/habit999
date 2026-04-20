import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const HabitContext = createContext();

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load habits from storage on mount
  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const stored = await AsyncStorage.getItem('habits');
      if (stored) {
        setHabits(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load habits:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveHabits = useCallback(async (newHabits) => {
    try {
      await AsyncStorage.setItem('habits', JSON.stringify(newHabits));
      setHabits(newHabits);
    } catch (error) {
      console.error('Failed to save habits:', error);
    }
  }, []);

  const addHabit = (habit) => {
    const newHabit = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      completedDates: [],
      currentStreak: 0,
      longestStreak: 0,
      ...habit,
    };
    const newHabits = [...habits, newHabit];
    saveHabits(newHabits);
  };

  const updateHabit = (id, updates) => {
    const newHabits = habits.map((h) => (h.id === id ? { ...h, ...updates } : h));
    saveHabits(newHabits);
  };

  const deleteHabit = (id) => {
    const newHabits = habits.filter((h) => h.id !== id);
    saveHabits(newHabits);
  };

  const logHabitCompletion = (habitId) => {
    const today = new Date().toISOString().split('T')[0];
    const habit = habits.find((h) => h.id === habitId);

    if (!habit) return;

    const completedDates = habit.completedDates || [];
    const isAlreadyCompleted = completedDates.includes(today);

    if (isAlreadyCompleted) {
      // Remove completion for today
      const filtered = completedDates.filter((d) => d !== today);
      const updatedHabit = recalculateStreaks({ ...habit, completedDates: filtered });
      updateHabit(habitId, updatedHabit);
    } else {
      // Add completion for today
      const updated = [...completedDates, today].sort();
      const updatedHabit = recalculateStreaks({ ...habit, completedDates: updated });
      updateHabit(habitId, updatedHabit);
    }
  };

  const recalculateStreaks = (habit) => {
    const dates = habit.completedDates || [];
    if (dates.length === 0) {
      return { ...habit, currentStreak: 0, longestStreak: 0 };
    }

    const sortedDates = dates.map((d) => new Date(d)).sort((a, b) => a - b);
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 1;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastCompletionDate = new Date(sortedDates[sortedDates.length - 1]);
    lastCompletionDate.setHours(0, 0, 0, 0);

    const daysDiff = Math.floor((today - lastCompletionDate) / (1000 * 60 * 60 * 24));

    if (daysDiff <= 1) {
      currentStreak = 1;
    }

    for (let i = 1; i < sortedDates.length; i++) {
      const prevDate = new Date(sortedDates[i - 1]);
      const currDate = new Date(sortedDates[i]);
      prevDate.setHours(0, 0, 0, 0);
      currDate.setHours(0, 0, 0, 0);

      const diff = Math.floor((currDate - prevDate) / (1000 * 60 * 60 * 24));

      if (diff === 1) {
        tempStreak++;
        currentStreak = tempStreak;
      } else if (diff > 1) {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 1;
        currentStreak = 0;
      }
    }

    longestStreak = Math.max(longestStreak, tempStreak);

    return { ...habit, currentStreak, longestStreak };
  };

  const isCompletedToday = (habitId) => {
    const today = new Date().toISOString().split('T')[0];
    const habit = habits.find((h) => h.id === habitId);
    return habit?.completedDates?.includes(today) || false;
  };

  const getHabitStats = (habitId) => {
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return null;

    const dates = habit.completedDates || [];
    const thisMonth = dates.filter((d) => {
      const date = new Date(d);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    });

    return {
      totalCompleted: dates.length,
      thisMonth: thisMonth.length,
      currentStreak: habit.currentStreak || 0,
      longestStreak: habit.longestStreak || 0,
    };
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        loading,
        addHabit,
        updateHabit,
        deleteHabit,
        logHabitCompletion,
        isCompletedToday,
        getHabitStats,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};
