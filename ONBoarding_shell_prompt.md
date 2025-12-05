Agent Prompt for ONB-2: Build Onboarding Shell & Routing

Issue: ONB-2 – Build Onboarding Shell & Routing
Goal: Create an /onboarding wizard with a top stepper, simple Next/Back navigation, and Mapmaker as Step 3. State should flow cleanly between steps, even if some steps are stubbed.

Context

You are working in an existing Next.js 14 (App Router) + TypeScript + Tailwind app with:

AppShell layout component

Mapmaker module already implemented under routes like /mapmaker/welcome, /mapmaker/select-goals, /mapmaker/goal-details, /mapmaker/summary.

A useGoalsStore Zustand store that manages Goal[].

We now want a higher-level onboarding wizard under /onboarding that:

Has 5 steps:

Welcome & expectations

Basic profile

Goals (Mapmaker)

Income & balance sheet (stub)

Review & submit (stub)

Uses a top stepper to show current step.

Has Next/Back buttons to move between steps.

Embeds the Mapmaker flow into Step 3 in a reasonable, minimal way (without rewriting all of Mapmaker).

Requirements
1. Create onboarding step config

Create a new module, e.g. src/modules/onboarding/steps.ts:

export type OnboardingStepId = 'welcome' | 'profile' | 'goals' | 'financials' | 'review';

export interface OnboardingStep {
  id: OnboardingStepId;
  index: number;           // 1-based
  label: string;           // e.g. "Welcome"
  description?: string;    // optional subtitle
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  { id: 'welcome',    index: 1, label: 'Welcome' },
  { id: 'profile',    index: 2, label: 'Your profile' },
  { id: 'goals',      index: 3, label: 'Goals' },
  { id: 'financials', index: 4, label: 'Income & balances' },
  { id: 'review',     index: 5, label: 'Review & submit' },
];


This will be the single source of truth for steps and ordering.

2. Create an onboarding store for wizard state

Add a new Zustand store src/modules/onboarding/state/useOnboardingStore.ts:

It should track:

currentStepId: OnboardingStepId

setCurrentStepId(id: OnboardingStepId)

Basic profile fields (for now, just to prove state flows):

fullName: string

email: string

setProfile(data: { fullName?: string; email?: string })

Use a simple in-memory store for now (no persistence required for this issue). Use TypeScript types.

3. Routing model: /onboarding/[stepId]

Use a dynamic route for onboarding:

Create src/app/onboarding/[stepId]/page.tsx.

Responsibilities:

Read the stepId from route params.

Validate it against ONBOARDING_STEPS.

If invalid, redirect to /onboarding/welcome.

Render:

A shared OnboardingShell layout (which you will create).

The appropriate step content component based on stepId.

Implement Next/Back behavior:

Determine current index from ONBOARDING_STEPS.

“Back” → previous step if exists (else disabled).

“Next” → next step if exists (else disabled for now).

Also add a redirect from /onboarding (without step) to /onboarding/welcome via src/app/onboarding/page.tsx.

4. OnboardingShell layout with top stepper

Create src/components/layout/OnboardingShell.tsx:

Wraps content similarly to AppShell but specialized for onboarding.

Layout:

Top: AppShell header (reuse, or embed inside).

Under header: a stepper showing all steps horizontally:

For each step in ONBOARDING_STEPS, display:

Step index number (1–5).

Label.

Style:

Current step: Deep Green background + white text.

Completed steps: LightGreen border/text.

Future steps: Gray.

Main content area: children for the step’s content.

Footer: Back/Next buttons.

Pass into OnboardingShell:

currentStep: OnboardingStep

onNext()

onBack()

isNextDisabled?: boolean

This shell should NOT hard-code the content of steps; just provide layout & navigation hooks.

5. Step content components

Create components for each step under src/modules/onboarding/views/:

OnboardingStepWelcome.tsx

Very simple:

Headline: “Welcome to your onboarding”.

1–2 sentences about what’s coming.

No special state.

OnboardingStepProfile.tsx

Form with:

Full name input.

Email input.

Use useOnboardingStore to:

Pre-fill values from store on mount.

Update store on change or on blur.

OnboardingShell should be told to enable Next only if both fields are non-empty and email looks roughly valid (basic regex or includes('@') is fine).

OnboardingStepGoals.tsx (Mapmaker embed)

Goal: embed the existing Mapmaker flow without massive refactor.

For this issue, keep it minimal:

Show a brief explanation: “In this step, we’ll map out your goals.”

Provide a button:

“Open Mapmaker” → navigates to /mapmaker/welcome in the same tab.

Once Mapmaker is complete (user returns manually), they can click “Next” in the onboarding wizard.

To wire this in a basic way:

Add also a small indicator, e.g. if useGoalsStore().goals.length > 0, show “✅ Goals captured”.

Disable the Next button if goals.length === 0, enable it otherwise.

This gives a clean handshake between Onboarding and Mapmaker without forced refactor in this issue.

OnboardingStepFinancials.tsx

Stub step proving state flow:

Inputs (optional for now):

Approx annual income.

Approx investable assets.

Store these in useOnboardingStore under a financials field if you wish, or keep in local state for now.

Next is always enabled (no heavy validation required).

OnboardingStepReview.tsx

Simple summary:

Show name + email from onboarding store.

Show a count of goals from Mapmaker store: e.g. “You’ve defined 3 goals.”

Show placeholders for income/net worth if captured.

Add a “Finish onboarding” button (for now, can just navigate to / or show a console log).

These components are pure client components and plugged into [stepId]/page.tsx via a switch based on stepId.

6. Wire it all together in [stepId]/page.tsx

In src/app/onboarding/[stepId]/page.tsx:

Mark as 'use client';.

Use ONBOARDING_STEPS and useOnboardingStore:

Compute currentStep from stepId.

Implement handleNext and handleBack:

Determine index in ONBOARDING_STEPS.

Use useRouter().push('/onboarding/{nextId}').

Pass isNextDisabled based on:

For welcome and financials and review: false.

For profile: depending on profile completeness.

For goals: depending on useGoalsStore().goals.length > 0.

7. Definition of done

/onboarding redirects to /onboarding/welcome.

/onboarding/welcome → /profile → /goals → /financials → /review flows with Back/Next.

Mapmaker not refactored, but:

Step 3 shows Mapmaker entry.

Step 3’s Next button requires at least one goal in useGoalsStore.

On refresh, currentStep is still derived from URL; basic profile data persists via useOnboardingStore across steps.

Typescript passes, no any.