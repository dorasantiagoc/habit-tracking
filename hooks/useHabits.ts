import { useState, useEffect } from 'react';
import { Habit } from '@/types/habit';

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);

  // Load habits from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('habits');
      if (stored) {
        setHabits(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading habits from storage:', error);
    }
  }, []);

  // Save habits to localStorage
  const saveHabits = (newHabits: Habit[]) => {
    try {
      localStorage.setItem('habits', JSON.stringify(newHabits));
      setHabits(newHabits);
    } catch (error) {
      console.error('Error saving habits to storage:', error);
    }
  };

  // Add new habit
  const addHabit = (habit: Omit<Habit, 'id' | 'createdAt'>) => {
    const newHabit: Habit = {
      ...habit,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    saveHabits([...habits, newHabit]);
  };

  // Delete habit
  const deleteHabit = (habitId: string) => {
    saveHabits(habits.filter(h => h.id !== habitId));
  };

  // Toggle habit completion for today
  const toggleHabitCompletion = (habitId: string) => {
    const today = getTodayDate();
    const updatedHabits = habits.map(habit => {
      if (habit.id === habitId) {
        const isCompletedToday = habit.completedDates.includes(today);
        const updatedCompletedDates = isCompletedToday
          ? habit.completedDates.filter(date => date !== today)
          : [...habit.completedDates, today];
        
        return { ...habit, completedDates: updatedCompletedDates };
      }
      return habit;
    });
    saveHabits(updatedHabits);
  };

  // Calculate streak for a habit
  const calculateStreak = (habit: Habit): number => {
    const today = new Date();
    let streak = 0;
    let currentDate = new Date(today);

    while (true) {
      const dateString = currentDate.toISOString().split('T')[0];
      
      if (habit.completedDates.includes(dateString)) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  return {
    habits,
    addHabit,
    deleteHabit,
    toggleHabitCompletion,
    calculateStreak,
  };
}

// Utility functions
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function getTodayDate(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
} 