'use client'

import { useState } from 'react';
import { useNativeFeatures, useTouchGestures } from '../hooks/useNativeFeatures';

export default function DiscoverPage() {
  const [clickedCube, setClickedCube] = useState(null);
  const [showReelViewer, setShowReelViewer] = useState(false);
  const [selectedCubeReels, setSelectedCubeReels] = useState(null);
  
  // Native mobile features
  const { hapticFeedback } = useNativeFeatures();

  // Touch gestures for closing reel viewer
  useTouchGestures(
    undefined, // onSwipeUp
    () => {
      if (showReelViewer) {
        closeReelViewer();
        hapticFeedback('light');
      }
    } // onSwipeDown to close
  );

  // Sample video data for each cube (you can replace with real video URLs)
  const cubeVideos = {
    1: {
      front: "/videos/cube1-front.mp4",
      back: "/videos/cube1-back.mp4", 
      left: "/videos/cube1-left.mp4",
      right: "/videos/cube1-right.mp4"
    },
    3: {
      front: "/videos/cube3-front.mp4",
      back: "/videos/cube3-back.mp4",
      left: "/videos/cube3-left.mp4", 
      right: "/videos/cube3-right.mp4"
    },
    4: {
      front: "/videos/cube4-front.mp4",
      back: "/videos/cube4-back.mp4",
      left: "/videos/cube4-left.mp4",
      right: "/videos/cube4-right.mp4"
    },
    6: {
      front: "/videos/cube6-front.mp4",
      back: "/videos/cube6-back.mp4",
      left: "/videos/cube6-left.mp4",
      right: "/videos/cube6-right.mp4"
    },
    9: {
      front: "/videos/cube9-front.mp4",
      back: "/videos/cube9-back.mp4", 
      left: "/videos/cube9-left.mp4",
      right: "/videos/cube9-right.mp4"
    }
  };

  const handleCubeClick = (cubeNumber) => {
    // Add haptic feedback on cube click
    hapticFeedback('medium');
    
    setClickedCube(cubeNumber);
    setSelectedCubeReels(cubeVideos[cubeNumber]);
    setShowReelViewer(true);
    
    // Reset the clicked state after animation
    setTimeout(() => {
      setClickedCube(null);
    }, 500);
  };

  const closeReelViewer = () => {
    hapticFeedback('light');
    setShowReelViewer(false);
    setSelectedCubeReels(null);
  };

  return (
    <main>
      {/* Custom Galaxy Background */}
      <div className="custom-galaxy-background"></div>

      {/* Multiple CSS 3D Cubes - mixed directions */}
      <div 
        className={`css-3d-item css-3d-item-1 ${clickedCube === 1 ? 'cube-clicked' : ''}`}
        onClick={() => handleCubeClick(1)}
      >
        <div className="cube">
          <div className="face front"></div>
          <div className="face back"></div>
          <div className="face right"></div>
          <div className="face left"></div>
          <div className="face top"></div>
          <div className="face bottom"></div>
        </div>
      </div>

      <div 
        className={`css-3d-item css-3d-item-3 ${clickedCube === 3 ? 'cube-clicked' : ''}`}
        onClick={() => handleCubeClick(3)}
      >
        <div className="cube">
          <div className="face front"></div>
          <div className="face back"></div>
          <div className="face right"></div>
          <div className="face left"></div>
          <div className="face top"></div>
          <div className="face bottom"></div>
        </div>
      </div>

      <div 
        className={`css-3d-item css-3d-item-4 ${clickedCube === 4 ? 'cube-clicked' : ''}`}
        onClick={() => handleCubeClick(4)}
      >
        <div className="cube">
          <div className="face front"></div>
          <div className="face back"></div>
          <div className="face right"></div>
          <div className="face left"></div>
          <div className="face top"></div>
          <div className="face bottom"></div>
        </div>
      </div>

      <div 
        className={`css-3d-item css-3d-item-6 ${clickedCube === 6 ? 'cube-clicked' : ''}`}
        onClick={() => handleCubeClick(6)}
      >
        <div className="cube">
          <div className="face front"></div>
          <div className="face back"></div>
          <div className="face right"></div>
          <div className="face left"></div>
          <div className="face top"></div>
          <div className="face bottom"></div>
        </div>
      </div>

      <div 
        className={`css-3d-item css-3d-item-9 ${clickedCube === 9 ? 'cube-clicked' : ''}`}
        onClick={() => handleCubeClick(9)}
      >
        <div className="cube">
          <div className="face front"></div>
          <div className="face back"></div>
          <div className="face right"></div>
          <div className="face left"></div>
          <div className="face top"></div>
          <div className="face bottom"></div>
        </div>
      </div>

      {/* Logo in top left */}
      <div className="logo-container">
        <img 
          src="/assets/images/3dgifmaker82403.gif" 
          alt="Turnt Nuwave Logo" 
          className="logo-top-left"
        />
      </div>

      {/* Content Overlay */}
      <div className="discover-content">
      </div>

      {/* Instagram-style Reel Viewer */}
      {showReelViewer && (
        <div className="reel-viewer-overlay">
          <div className="reel-viewer">
            {/* Close button */}
            <button className="reel-close-btn" onClick={closeReelViewer}>
              ✕
            </button>
            
            {/* Reel container */}
            <div className="reel-container">
              {selectedCubeReels && Object.entries(selectedCubeReels).map(([side, videoUrl], index) => (
                <div key={side} className="reel-item">
                  <video 
                    className="reel-video"
                    src={videoUrl as string}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                  <div className="reel-info">
                    <h3>Cube Reel - {side.charAt(0).toUpperCase() + side.slice(1)}</h3>
                    <p>Swipe up/down for more reels</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Scroll indicators */}
            <div className="reel-nav">
              <div className="nav-dot active"></div>
              <div className="nav-dot"></div>
              <div className="nav-dot"></div>
              <div className="nav-dot"></div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}