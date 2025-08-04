export interface Habit {
  id: string;
  name: string;
  startDate: string;
  dueDate?: string;
  completedDates: string[];
  createdAt: string;
}

export interface AppState {
  habits: Habit[];
  currentScreen: 'habits' | 'addHabit';
  formData: {
    habitName: string;
    startDate: string;
  };
} 