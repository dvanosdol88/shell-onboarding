'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ONBOARDING_STEPS, OnboardingStepId } from '@/modules/onboarding/steps';
import { OnboardingShell } from '@/components/layout/OnboardingShell';
import { OnboardingStepWelcome } from '@/modules/onboarding/views/OnboardingStepWelcome';
import { OnboardingStepProfile } from '@/modules/onboarding/views/OnboardingStepProfile';
import { OnboardingStepGoals } from '@/modules/onboarding/views/OnboardingStepGoals';
import { OnboardingStepFinancials } from '@/modules/onboarding/views/OnboardingStepFinancials';
import { OnboardingStepReview } from '@/modules/onboarding/views/OnboardingStepReview';
import { useOnboardingStore } from '@/modules/onboarding/state/useOnboardingStore';
import { useGoalsStore } from '@/modules/mapmaker/state/useGoalsStore';

export default function OnboardingStepPage() {
    const router = useRouter();
    const params = useParams();
    const stepId = params.stepId as OnboardingStepId;

    // Hydration fix for persisted store (optional but good practice)
    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const { profile, setCurrentStepId } = useOnboardingStore();
    const { goals } = useGoalsStore();

    // Validate step
    const currentStepIndex = ONBOARDING_STEPS.findIndex((s) => s.id === stepId);
    const isValidStep = currentStepIndex !== -1;

    useEffect(() => {
        if (!isValidStep) {
            router.replace('/onboarding/welcome');
        } else {
            setCurrentStepId(stepId);
        }
    }, [stepId, isValidStep, router, setCurrentStepId]);

    if (!isValidStep || !isHydrated) return null; // Or a loading spinner

    const currentStep = ONBOARDING_STEPS[currentStepIndex];

    // Logic for Next/Back
    const handleNext = () => {
        const nextIndex = currentStepIndex + 1;
        if (nextIndex < ONBOARDING_STEPS.length) {
            const nextStepId = ONBOARDING_STEPS[nextIndex].id;
            router.push(`/onboarding/${nextStepId}`);
        } else {
            // Last step - could handle submission here or let the view handle it
            console.log("Wizard completed");
        }
    };

    const handleBack = () => {
        const prevIndex = currentStepIndex - 1;
        if (prevIndex >= 0) {
            const prevStepId = ONBOARDING_STEPS[prevIndex].id;
            router.push(`/onboarding/${prevStepId}`);
        }
    };

    // Logic for Next Disabled
    let isNextDisabled = false;

    if (stepId === 'profile') {
        const isEmailValid = profile.email.includes('@'); // Basic check
        isNextDisabled = !profile.fullName || !isEmailValid;
    } else if (stepId === 'goals') {
        isNextDisabled = goals.length === 0;
    }
    // welcome, financials, review -> not disabled (or handled by view)

    // Render content based on step
    const renderStepContent = () => {
        switch (stepId) {
            case 'welcome': return <OnboardingStepWelcome />;
            case 'profile': return <OnboardingStepProfile />;
            case 'goals': return <OnboardingStepGoals />;
            case 'financials': return <OnboardingStepFinancials />;
            case 'review': return <OnboardingStepReview />;
            default: return null;
        }
    };

    return (
        <OnboardingShell
            currentStepId={stepId}
            onNext={handleNext}
            onBack={handleBack}
            isNextDisabled={isNextDisabled}
            isBackDisabled={currentStepIndex === 0}
        >
            {renderStepContent()}
        </OnboardingShell>
    );
}
