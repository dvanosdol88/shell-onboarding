'use client';

import React from 'react';
import { useOnboardingStore } from '../state/useOnboardingStore';
import { useGoalsStore } from '@/modules/mapmaker/state/useGoalsStore';

export function OnboardingStepReview() {
    const { profile, financials } = useOnboardingStore();
    const { goals } = useGoalsStore();

    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <h2 className="text-2xl font-bold text-gray-900">Review & Submit</h2>
                <p className="text-gray-500">Please review your information before submitting.</p>
            </div>

            <div className="bg-white border rounded-lg divide-y">
                {/* Profile Section */}
                <div className="p-4 space-y-2">
                    <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Profile</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="block text-gray-500">Full Name</span>
                            <span className="font-medium">{profile.fullName || "Not provided"}</span>
                        </div>
                        <div>
                            <span className="block text-gray-500">Email</span>
                            <span className="font-medium">{profile.email || "Not provided"}</span>
                        </div>
                    </div>
                </div>

                {/* Goals Section */}
                <div className="p-4 space-y-2">
                    <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Goals</h3>
                    <div className="text-sm">
                        {goals.length > 0 ? (
                            <p>You've defined <span className="font-bold text-green-600">{goals.length} goals</span>.</p>
                        ) : (
                            <p className="text-gray-400 italic">No goals selected.</p>
                        )}
                    </div>
                </div>

                {/* Financials Section */}
                <div className="p-4 space-y-2">
                    <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Financials</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="block text-gray-500">Annual Income</span>
                            <span className="font-medium">{financials.annualIncome ? `$${financials.annualIncome}` : "Not provided"}</span>
                        </div>
                        <div>
                            <span className="block text-gray-500">Investable Assets</span>
                            <span className="font-medium">{financials.investableAssets ? `$${financials.investableAssets}` : "Not provided"}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-center pt-4">
                {/* The "Finish" button is handled by the Shell's Next button in this layout logic typically, 
            but prompt says "Add a 'Finish onboarding' button (for now, can just navigate to / or show a console log)."
            If I rely on Shell's Next button, I should repurpose it or hide it and show this one.
            However, Shell has "Next". I'll let Shell handle "Next" as "Finish" on the last step, OR add a button here.
            Requirement: "Add a 'Finish onboarding' button".
            I'll add it here for distinct action, and maybe Shell Next just does nothing or is hidden?
            Prompt says "Footer: Back/Next buttons". So I probably shouldn't duplicate.
            I will let the Shell's "Next" button be the primary action, but on the last step it could say "Finish"?
            The Shell layout I built has generic "Next". For now I will add a button here as requested, 
            and maybe the Shell Next button navigates to a completion page or same.
            Actually, commonly Next becomes Finish on last step.
            I will Stick to the requested "Add a 'Finish onboarding' button..." inside the view.
        */}
                <button
                    className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg shadow transition-colors"
                    onClick={() => {
                        console.log("Submitting Onboarding Data:", { profile, financials, goals });
                        alert("Onboarding Complete! Data logged to console.");
                        window.location.href = '/';
                    }}
                >
                    Finish Onboarding
                </button>
            </div>
        </div>
    );
}
