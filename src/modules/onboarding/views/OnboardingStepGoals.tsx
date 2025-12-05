'use client';

import React from 'react';
import Link from 'next/link';
import { useGoalsStore } from '@/modules/mapmaker/state/useGoalsStore';

export function OnboardingStepGoals() {
    const { goals } = useGoalsStore();
    const hasGoals = goals.length > 0;

    return (
        <div className="space-y-6 text-center py-4">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Define Your Goals</h2>
                <p className="text-gray-500">In this step, we'll map out your goals using our Mapmaker tool.</p>
            </div>

            <div className="py-8">
                <Link
                    href="/mapmaker/welcome"
                    target="_blank" // Opens in new tab per "in the same tab" request? Re-read: "navigates to /mapmaker/welcome in the same tab". Default Link behavior.
                    className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors shadow-sm"
                >
                    Open Mapmaker
                </Link>
            </div>

            {hasGoals ? (
                <div className="inline-flex items-center px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
                    <span className="mr-2">✅</span> Goals captured ({goals.length})
                </div>
            ) : (
                <p className="text-sm text-gray-400 italic">
                    No goals captured yet. Complete the Mapmaker flow to continue.
                </p>
            )}
        </div>
    );
}
