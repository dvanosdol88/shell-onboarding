export type OnboardingStepId = 'welcome' | 'profile' | 'goals' | 'financials' | 'review';

export interface OnboardingStep {
    id: OnboardingStepId;
    index: number;           // 1-based
    label: string;           // e.g. "Welcome"
    description?: string;    // optional subtitle
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
    { id: 'welcome', index: 1, label: 'Welcome' },
    { id: 'profile', index: 2, label: 'Your profile' },
    { id: 'goals', index: 3, label: 'Goals' },
    { id: 'financials', index: 4, label: 'Income & balances' },
    { id: 'review', index: 5, label: 'Review & submit' },
];
