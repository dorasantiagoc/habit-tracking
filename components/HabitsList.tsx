import React from 'react';
import { Button } from './ui/button';
import { Plus } from 'lucide-react';
import { HabitItem } from './HabitItem';
import { useHabits } from '../hooks/useHabits';
import { Input } from './ui/input';

interface HabitsListProps {
  onAddHabit: () => void;
}

export function HabitsList({ onAddHabit }: HabitsListProps) {
  const { habits, toggleHabitCompletion, deleteHabit, calculateStreak } = useHabits();

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const handleDelete = (habitId: string) => {
    if (confirm('Are you sure you want to delete this habit?')) {
      deleteHabit(habitId);
    }
  };

  if (habits.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-2xl font-semibold text-foreground mb-3">
          no habits yet
        </h3>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          start building good habits by adding your first one! track your progress and build consistency.
        </p>
        <Button 
          onClick={onAddHabit} 
          size="lg"
          variant="primary"
          style={{ 
            backgroundColor: 'oklch(0.6104 0.0767 299.7335)', 
            color: 'oklch(0.9777 0.0041 301.4256)',
            border: 'none',
            transition: 'background-color 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'oklch(0.6104 0.0767 299.7335 / 0.9)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'oklch(0.6104 0.0767 299.7335)';
          }}
        >
          <Plus className="mr-2 h-5 w-5" />
          add your first habit
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            your habits
          </h2>
          <p className="text-muted-foreground mt-1">
            {habits.length} habit{habits.length !== 1 ? 's' : ''} • keep up the great work!
          </p>
        </div>
        <Button 
          onClick={onAddHabit}
          variant="primary"
          style={{ 
            backgroundColor: 'oklch(0.6104 0.0767 299.7335)', 
            color: 'oklch(0.9777 0.0041 301.4256)',
            border: 'none',
            transition: 'background-color 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'oklch(0.6104 0.0767 299.7335 / 0.9)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'oklch(0.6104 0.0767 299.7335)';
          }}
        >
          <Plus className="mr-2 h-4 w-4" />
          add habit
        </Button>
      </div>
      
      <div className="space-y-4">
        {habits.map((habit) => {
          const today = getTodayDate();
          const isCompletedToday = habit.completedDates.includes(today);
          const streak = calculateStreak(habit);

          return (
            <HabitItem
              key={habit.id}
              habit={habit}
              isCompletedToday={isCompletedToday}
              streak={streak}
              onToggle={toggleHabitCompletion}
              onDelete={handleDelete}
            />
          );
        })}
      </div>


    </div>
  );
}