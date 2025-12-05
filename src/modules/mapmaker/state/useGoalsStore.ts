import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Simple Goal type
export interface Goal {
    id: string;
    name: string;
}

interface GoalsState {
    goals: Goal[];
    addGoal: (goal: Goal) => void;
    removeGoal: (id: string) => void;
}

export const useGoalsStore = create<GoalsState>()(
    persist(
        (set) => ({
            goals: [],
            addGoal: (goal) => set((state) => ({ goals: [...state.goals, goal] })),
            removeGoal: (id) => set((state) => ({ goals: state.goals.filter((g) => g.id !== id) })),
        }),
        {
            name: 'mapmaker-goals-storage',
        }
    )
);
