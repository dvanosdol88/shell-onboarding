import React from 'react';
import { OnboardingStep, ONBOARDING_STEPS, OnboardingStepId } from '@/modules/onboarding/steps';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface OnboardingShellProps {
    currentStepId: OnboardingStepId;
    children: React.ReactNode;
    onNext: () => void;
    onBack: () => void;
    isNextDisabled?: boolean;
    isBackDisabled?: boolean; // Added for flexibility
}

export function OnboardingShell({
    currentStepId,
    children,
    onNext,
    onBack,
    isNextDisabled = false,
    isBackDisabled = false,
}: OnboardingShellProps) {
    const currentStepIndex = ONBOARDING_STEPS.findIndex((s) => s.id === currentStepId);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header (Placeholder/Reuse AppShell header) */}
            <header className="bg-white border-b h-16 flex items-center px-8 shadow-sm">
                <div className="font-bold text-xl text-gray-800">RIA Onboarding</div>
            </header>

            {/* Stepper */}
            <div className="bg-white border-b py-4">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="flex items-center justify-between">
                        {ONBOARDING_STEPS.map((step, index) => {
                            const isActive = step.id === currentStepId;
                            const isCompleted = index < currentStepIndex;
                            const isFuture = index > currentStepIndex;

                            return (
                                <div key={step.id} className="flex flex-col items-center flex-1 relative">
                                    {/* Connector Line (Left) */}
                                    {index > 0 && (
                                        <div
                                            className={cn(
                                                "absolute top-4 right-[50%] left-[-50%] h-[2px]",
                                                isCompleted || isActive ? "bg-green-500" : "bg-gray-200"
                                            )}
                                        />
                                    )}

                                    <div
                                        className={cn(
                                            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium z-10 transition-colors duration-200",
                                            isActive && "bg-green-700 text-white shadow-md scale-110",
                                            isCompleted && "bg-white border-2 border-green-500 text-green-700",
                                            isFuture && "bg-gray-200 text-gray-500"
                                        )}
                                    >
                                        {isCompleted ? '✓' : step.index}
                                    </div>
                                    <span
                                        className={cn(
                                            "text-xs mt-2 font-medium",
                                            isActive && "text-green-800",
                                            isCompleted && "text-green-600",
                                            isFuture && "text-gray-400"
                                        )}
                                    >
                                        {step.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 max-w-2xl w-full mx-auto p-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 min-h-[400px]">
                    {children}
                </div>
            </main>

            {/* Footer / Navigation */}
            <footer className="bg-white border-t p-6">
                <div className="max-w-2xl mx-auto flex justify-between">
                    <button
                        onClick={onBack}
                        disabled={isBackDisabled}
                        className={cn(
                            "px-6 py-2 rounded-lg font-medium transition-colors",
                            isBackDisabled
                                ? "text-gray-300 cursor-not-allowed"
                                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                        )}
                    >
                        Back
                    </button>

                    <button
                        onClick={onNext}
                        disabled={isNextDisabled}
                        className={cn(
                            "px-6 py-2 rounded-lg font-medium transition-colors",
                            isNextDisabled
                                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                : "bg-green-600 text-white hover:bg-green-700 shadow-sm"
                        )}
                    >
                        Next
                    </button>
                </div>
            </footer>
        </div>
    );
}
