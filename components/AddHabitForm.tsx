import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { useHabits } from '../hooks/useHabits';

interface AddHabitFormProps {
  onBack: () => void;
}

export function AddHabitForm({ onBack }: AddHabitFormProps) {
  const { addHabit } = useHabits();
  const [habitName, setHabitName] = useState('');
  const [startDate, setStartDate] = useState(getTodayDate());
  const [dueDate, setDueDate] = useState('');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  function getTodayDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!habitName.trim()) {
      alert('please enter a habit name');
      return;
    }

    if (!startDate) {
      alert('please select a start date');
      return;
    }

    addHabit({
      name: habitName.trim(),
      startDate,
      dueDate: dueDate || undefined,
      completedDates: [],
    });

    setHabitName('');
    setStartDate(getTodayDate());
    setDueDate('');
    onBack();
  };

  const handleCancel = () => {
    if (habitName.trim() || startDate !== getTodayDate()) {
      setShowConfirmDialog(true);
    } else {
      onBack();
    }
  };

  const confirmCancel = () => {
    setHabitName('');
    setStartDate(getTodayDate());
    setDueDate('');
    setShowConfirmDialog(false);
    onBack();
  };

  return (
    <>
      <Card className="w-full bg-card border-0 shadow-none">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-foreground">
            add new habit
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="habitName" className="text-foreground">
                habit name
              </Label>
              <Input
                id="habitName"
                type="text"
                placeholder="e.g., Drink 8 glasses of water"
                value={habitName}
                onChange={(e) => setHabitName(e.target.value)}
                className="border-border focus:border-ring"
                required
              />
            </div>
            
            <div className="flex gap-4">
              <div className="flex-1 space-y-2">
                <Label htmlFor="startDate" className="text-foreground">
                  start date
                </Label>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border-border focus:border-ring"
                  required
                />
              </div>
              
              <div className="flex-1 space-y-2">
                <Label htmlFor="dueDate" className="text-foreground">
                  due date
                </Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="border-border focus:border-ring"
                />
              </div>
            </div>
            
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                className="flex-1"
                style={{ 
                  border: '1px solid oklch(0.9329 0.0124 301.2783)',
                  backgroundColor: 'oklch(0.9777 0.0041 301.4256)',
                  color: 'oklch(0.3651 0.0325 287.0807)',
                  transition: 'background-color 0.2s ease, color 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'oklch(0.7889 0.0802 359.9375)';
                  e.currentTarget.style.color = 'oklch(0.3394 0.0441 1.7583)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'oklch(0.9777 0.0041 301.4256)';
                  e.currentTarget.style.color = 'oklch(0.3651 0.0325 287.0807)';
                }}
              >
                cancel
              </Button>
              <Button 
                type="submit"
                variant="primary"
                className="flex-1"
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
                create habit
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent
          className="bg-card bg-opacity-100 border border-border"
          style={{ backgroundColor: 'oklch(1.0000 0 0)' }}
        >
          <DialogHeader>
            <DialogTitle className="text-foreground">
              confirm action
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              are you sure you want to cancel? all changes will be lost.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
              style={{ 
                border: '1px solid oklch(0.9329 0.0124 301.2783)',
                backgroundColor: 'oklch(0.9777 0.0041 301.4256)',
                color: 'oklch(0.3651 0.0325 287.0807)',
                transition: 'background-color 0.2s ease, color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'oklch(0.7889 0.0802 359.9375)';
                e.currentTarget.style.color = 'oklch(0.3394 0.0441 1.7583)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'oklch(0.9777 0.0041 301.4256)';
                e.currentTarget.style.color = 'oklch(0.3651 0.0325 287.0807)';
              }}
            >
              no, keep editing
            </Button>
            <Button
              variant="destructive"
              onClick={confirmCancel}
              style={{ 
                backgroundColor: 'oklch(0.6332 0.1578 22.6734)',
                color: 'oklch(0.9777 0.0041 301.4256)',
                border: 'none',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'oklch(0.6332 0.1578 22.6734 / 0.9)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'oklch(0.6332 0.1578 22.6734)';
              }}
            >
              yes, cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}