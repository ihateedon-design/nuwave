'use client'

import { useState, useEffect } from 'react';

interface OnboardingStep {
  title: string;
  description: string;
  target?: string;
  animation?: string;
}

const onboardingSteps: OnboardingStep[] = [
  {
    title: "Welcome to Turnt Nuwave!",
    description: "Experience 3D interactive reels like never before",
    animation: "welcome"
  },
  {
    title: "Floating 3D Cubes",
    description: "Tap any cube to explore its video content",
    target: ".css-3d-item",
    animation: "pulse"
  },
  {
    title: "Reel Viewer",
    description: "Swipe down to close the reel viewer",
    animation: "swipe"
  },
  {
    title: "Ready to Explore!",
    description: "Tap any cube to get started",
    animation: "ready"
  }
];

export default function OnboardingModal({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeOnboarding();
    }
  };

  const skipOnboarding = () => {
    completeOnboarding();
  };

  const completeOnboarding = () => {
    setIsVisible(false);
    setTimeout(() => {
      onComplete();
      // Save that user has seen onboarding
      localStorage.setItem('turnt-nuwave-onboarding', 'completed');
    }, 300);
  };

  if (!isVisible) return null;

  const step = onboardingSteps[currentStep];

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-content">
        
        {/* Animation Container */}
        <div className="onboarding-animation">
          {step.animation === 'welcome' && (
            <div className="welcome-animation">
              <div className="animated-cube">
                <div className="cube-face front">🎵</div>
                <div className="cube-face back">🎶</div>
                <div className="cube-face right">🎼</div>
                <div className="cube-face left">🎵</div>
                <div className="cube-face top">⭐</div>
                <div className="cube-face bottom">✨</div>
              </div>
            </div>
          )}
          
          {step.animation === 'pulse' && (
            <div className="pulse-animation">
              <div className="demo-cube pulse">
                <div className="tap-indicator">👆</div>
              </div>
            </div>
          )}
          
          {step.animation === 'swipe' && (
            <div className="swipe-animation">
              <div className="phone-mockup">
                <div className="swipe-gesture">
                  <div className="swipe-arrow">↓</div>
                  <span>Swipe Down</span>
                </div>
              </div>
            </div>
          )}
          
          {step.animation === 'ready' && (
            <div className="ready-animation">
              <div className="success-icon">🚀</div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="onboarding-text">
          <h2>{step.title}</h2>
          <p>{step.description}</p>
        </div>

        {/* Progress Dots */}
        <div className="onboarding-progress">
          {onboardingSteps.map((_, index) => (
            <div 
              key={index} 
              className={`progress-dot ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
            ></div>
          ))}
        </div>

        {/* Navigation */}
        <div className="onboarding-navigation">
          <button 
            className="btn-secondary" 
            onClick={skipOnboarding}
          >
            Skip
          </button>
          <button 
            className="btn-primary" 
            onClick={nextStep}
          >
            {currentStep === onboardingSteps.length - 1 ? 'Get Started' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}