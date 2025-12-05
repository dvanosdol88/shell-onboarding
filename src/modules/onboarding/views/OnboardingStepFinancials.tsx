'use client';

import React from 'react';
import { useOnboardingStore } from '../state/useOnboardingStore';

export function OnboardingStepFinancials() {
    const { financials, setFinancials } = useOnboardingStore();

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Income & Balances</h2>
                <p className="text-gray-500">Help us understand your current financial standing.</p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <label htmlFor="annualIncome" className="block text-sm font-medium text-gray-700">
                        Approximate Annual Income
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 sm:text-sm">$</span>
                        </div>
                        <input
                            id="annualIncome"
                            type="text"
                            value={financials.annualIncome}
                            onChange={(e) => setFinancials({ annualIncome: e.target.value })}
                            className="w-full pl-7 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-shadow"
                            placeholder="0"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="investableAssets" className="block text-sm font-medium text-gray-700">
                        Investable Assets
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 sm:text-sm">$</span>
                        </div>
                        <input
                            id="investableAssets"
                            type="text"
                            value={financials.investableAssets}
                            onChange={(e) => setFinancials({ investableAssets: e.target.value })}
                            className="w-full pl-7 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-shadow"
                            placeholder="0"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
