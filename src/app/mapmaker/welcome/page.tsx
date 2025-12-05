'use client';

import Link from 'next/link';
import { useGoalsStore } from '@/modules/mapmaker/state/useGoalsStore';

export default function MapmakerWelcomeStub() {
    const { addGoal } = useGoalsStore();

    const handleCreateMockGoal = () => {
        addGoal({ id: Date.now().toString(), name: 'Retire Early' });
        alert("Mock goal 'Retire Early' added! You can now return to Onboarding.");
    };

    return (
        <div className="p-8 text-center space-y-4">
            <h1 className="text-2xl font-bold">Mapmaker Welcome (Stub)</h1>
            <p>This mimics the specific route /mapmaker/welcome.</p>

            <button
                onClick={handleCreateMockGoal}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Simulate "Capture Goal"
            </button>

            <p className="text-sm text-gray-500">
                (Clicking button adds a goal to the global store so you can pass the Onboarding measure)
            </p>

            <div className="mt-8">
                <p>After simulated capture, return to the Onboarding tab manually (as if you closed this or navigated back).</p>
            </div>
        </div>
    );
}
