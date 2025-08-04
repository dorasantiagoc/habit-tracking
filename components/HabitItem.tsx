import React from 'react';
import { Card, CardContent } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import { Trash2 } from 'lucide-react';
import { Habit } from '../types/habit';

interface HabitItemProps {
  habit: Habit;
  isCompletedToday: boolean;
  streak: number;
  onToggle: (habitId: string) => void;
  onDelete: (habitId: string) => void;
}

export function HabitItem({ 
  habit, 
  isCompletedToday, 
  streak, 
  onToggle, 
  onDelete 
}: HabitItemProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Card className={`transition-all duration-300 hover:shadow-lg border-border ${
      isCompletedToday ? 'bg-accent/20 border-accent' : 'bg-card'
    }`}>
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <Checkbox
            checked={isCompletedToday}
            onCheckedChange={() => onToggle(habit.id)}
            className="h-5 w-5"
          />
          
          <div className="flex-1">
            <h3 className={`font-semibold text-lg transition-colors ${
              isCompletedToday 
                ? 'line-through text-muted-foreground' 
                : 'text-foreground'
            }`}>
              {habit.name}
            </h3>
            <div className="flex gap-4 text-sm text-muted-foreground mt-2">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Started: {formatDate(habit.startDate)}
              </span>
              <span className="flex items-center gap-1 text-accent-foreground font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {streak} day{streak !== 1 ? 's' : ''} streak
              </span>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(habit.id)}
            className="text-muted-foreground hover:text-destructive transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
} 