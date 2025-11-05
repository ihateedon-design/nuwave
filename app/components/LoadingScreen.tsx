'use client'

import { useEffect, useState } from 'react';

export default function LoadingScreen({ onLoadingComplete }: { onLoadingComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    // Show logo after brief delay
    setTimeout(() => setShowLogo(true), 300);

    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onLoadingComplete, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <div className="loading-screen">
      <div className="loading-content">
        {/* App Logo */}
        <div className={`app-logo ${showLogo ? 'show' : ''}`}>
          <div className="logo-cube">
            <div className="cube-face front">T</div>
            <div className="cube-face back">N</div>
            <div className="cube-face right">♪</div>
            <div className="cube-face left">♫</div>
            <div className="cube-face top">✦</div>
            <div className="cube-face bottom">★</div>
          </div>
          <h1 className="app-title">Turnt Nuwave</h1>
          <p className="app-subtitle">3D Interactive Reels</p>
        </div>

        {/* Loading Bar */}
        <div className="loading-bar-container">
          <div className="loading-bar">
            <div 
              className="loading-progress" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="loading-text">Loading your experience...</p>
        </div>

        {/* Floating particles */}
        <div className="loading-particles">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className={`particle particle-${i}`}></div>
          ))}
        </div>
      </div>
    </div>
  );
}