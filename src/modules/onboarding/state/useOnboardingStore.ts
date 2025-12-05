import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { OnboardingStepId } from '../steps';

interface OnboardingState {
    currentStepId: OnboardingStepId | null; // Can be null initially or derived from URL
    profile: {
        fullName: string;
        email: string;
    };
    financials: {
        annualIncome: string;
        investableAssets: string;
    };
    setCurrentStepId: (id: OnboardingStepId) => void;
    setProfile: (data: { fullName?: string; email?: string }) => void;
    setFinancials: (data: { annualIncome?: string; investableAssets?: string }) => void;
}

export const useOnboardingStore = create<OnboardingState>()(
    persist(
        (set) => ({
            currentStepId: null,
            profile: {
                fullName: '',
                email: '',
            },
            financials: {
                annualIncome: '',
                investableAssets: '',
            },
            setCurrentStepId: (id) => set({ currentStepId: id }),
            setProfile: (data) =>
                set((state) => ({
                    profile: { ...state.profile, ...data },
                })),
            setFinancials: (data) =>
                set((state) => ({
                    financials: { ...state.financials, ...data },
                })),
        }),
        {
            name: 'onboarding-storage',
        }
    )
);
