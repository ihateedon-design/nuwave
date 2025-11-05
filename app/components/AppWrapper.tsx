'use client'

import { useState, useEffect } from 'react';
import LoadingScreen from './LoadingScreen';
import OnboardingModal from './OnboardingModal';

export default function AppWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false); // Temporarily disable loading
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    // Check if user has seen onboarding before
    const hasSeenOnboarding = localStorage.getItem('turnt-nuwave-onboarding');
    if (!hasSeenOnboarding) {
      // Temporarily disable onboarding
      // setShowOnboarding(true);
    }
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  return (
    <>
      {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}
      {showOnboarding && !isLoading && <OnboardingModal onComplete={handleOnboardingComplete} />}
      <div className={`app-content ${isLoading ? 'hidden' : 'visible'}`}>
        {children}
      </div>
    </>
  );
}