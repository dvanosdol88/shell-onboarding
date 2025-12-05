import React from 'react';

export function OnboardingStepWelcome() {
    return (
        <div className="flex flex-col items-center text-center space-y-6 py-8">
            <h1 className="text-3xl font-bold text-gray-900">Welcome to your onboarding</h1>
            <p className="text-lg text-gray-600 max-w-md">
                We're excited to get you started. This brief process will help us understand your financial picture and goals so we can tailor our services to you.
            </p>
            <div className="p-4 bg-green-50 rounded-lg border border-green-100 text-green-800 text-sm">
                It should take about 5 minutes to complete.
            </div>
        </div>
    );
}
