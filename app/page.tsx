'use client';

import React, { useState } from 'react';
import { HabitsList } from '../components/HabitsList';
import { AddHabitForm } from '../components/AddHabitForm';

export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState<'habits' | 'addHabit'>('habits');

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-4">
        <header className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 mb-8 shadow-lg">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold from-primary to-primary/70 bg-clip-text text-foreground">
                habit tracker
              </h1>
              <p className="text-muted-foreground mt-1">
                build better habits, one day at a time
              </p>
            </div>
          </div>
        </header>

        <main className="space-y-6">
          {currentScreen === 'habits' ? (
            <div className="bg-card/60 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-lg">
              <HabitsList onAddHabit={() => setCurrentScreen('addHabit')} />
            </div>
          ) : (
            <div className="bg-card/60 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-lg">
              <AddHabitForm onBack={() => setCurrentScreen('habits')} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
} 