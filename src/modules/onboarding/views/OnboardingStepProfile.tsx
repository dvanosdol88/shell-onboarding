'use client';

import React from 'react';
import { useOnboardingStore } from '../state/useOnboardingStore';

export function OnboardingStepProfile() {
    const { profile, setProfile } = useOnboardingStore();

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Your Profile</h2>
                <p className="text-gray-500">Please provide your basic contact information.</p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                        Full Name
                    </label>
                    <input
                        id="fullName"
                        type="text"
                        value={profile.fullName}
                        onChange={(e) => setProfile({ fullName: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-shadow"
                        placeholder="e.g. Jane Doe"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email Address
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ email: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-shadow"
                        placeholder="e.g. jane@example.com"
                    />
                </div>
            </div>
        </div>
    );
}
