'use client'

import { useState } from 'react';

export default function ExplorePage() {
  const [splineApp, setSplineApp] = useState(null);

  return (
    <main>
      {/* Custom Galaxy Background */}
      <div className="custom-galaxy-background"></div>

      {/* Logo in top left */}
      <div className="logo-container">
        <img 
          src="/assets/images/3dgifmaker82403.gif" 
          alt="Turnt Nuwave Logo" 
          className="logo-top-left"
        />
      </div>

      {/* Page Content */}
      <div className="explore-content">
        <h1 className="explore-title">Explore</h1>
        
        {/* Just the floating stars */}
        <div className="spline-full-display">
          <div className="container-stars">
            <div className="star star-1"></div>
            <div className="star star-2"></div>
            <div className="star star-3"></div>
            <div className="star star-4"></div>
            <div className="star star-5"></div>
            <div className="star star-6"></div>
          </div>
        </div>
        
        <p className="explore-description">
          Beautiful animated stars floating in space!
        </p>
      </div>
    </main>
  );
}