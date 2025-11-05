'use client'

import { useEffect, useRef, useState } from 'react';

export default function Code3DPage() {
  const canvasRef = useRef(null);
  const [code, setCode] = useState(`// Live CSS 3D Coding - Change this code and see results!

// Change cube color
cube.style.background = 'linear-gradient(45deg, #00ccff, #0088cc)';

// Rotate cube
cube.style.transform = 'rotateX(45deg) rotateY(45deg) rotateZ(15deg)';

// Scale cube
cube.style.transform += ' scale(1.2)';

// Add glow effect
cube.style.boxShadow = '0 0 30px #00ccff';`);

  const [cubeStyle, setCubeStyle] = useState<{
    background?: string;
    transform?: string;
    boxShadow?: string;
  }>({});

  // Execute code and update cube
  useEffect(() => {
    try {
      // Create a mock cube object that updates our state
      const cube = {
        style: {},
        get background() { return this.style.background; },
        set background(val) { this.style.background = val; },
        get transform() { return this.style.transform; },
        set transform(val) { this.style.transform = val; },
        get boxShadow() { return this.style.boxShadow; },
        set boxShadow(val) { this.style.boxShadow = val; }
      };

      // Execute user code
      const userFunction = new Function('cube', code);
      userFunction(cube);
      
      // Update component state
      setCubeStyle(cube.style);
    } catch (error) {
      console.log('Code error:', error.message);
    }
  }, [code]);

  return (
    <main>
      {/* Galaxy Background */}
      <div className="custom-galaxy-background"></div>

      {/* Logo */}
      <div className="logo-container">
        <img 
          src="/assets/images/3dgifmaker82403.gif" 
          alt="Turnt Nuwave Logo" 
          className="logo-top-left"
        />
      </div>

      {/* Main Content */}
      <div className="code3d-container">
        <h1 className="code3d-title">Live 3D Coding</h1>
        
        <div className="coding-layout">
          {/* Code Editor */}
          <div className="code-editor-section">
            <h3>Live CSS Code:</h3>
            <textarea
              className="code-editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Write your 3D CSS code here..."
            />
          </div>

          {/* 3D Viewport */}
          <div className="viewport-section">
            <h3>3D Output:</h3>
            <div className="viewport-container">
              <div className="css-3d-scene">
                <div 
                  className="live-cube"
                  style={{
                    width: '100px',
                    height: '100px',
                    background: cubeStyle.background || 'linear-gradient(45deg, #00ff00, #008800)',
                    transform: cubeStyle.transform || 'rotateX(15deg) rotateY(15deg)',
                    boxShadow: cubeStyle.boxShadow || '0 10px 20px rgba(0, 255, 0, 0.3)',
                    transformStyle: 'preserve-3d',
                    margin: '50px auto',
                    borderRadius: '10px',
                    transition: 'all 0.3s ease'
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="code-info">
          <p>✨ Edit the code on the left to see real-time changes in the 3D cube!</p>
          <p>🎮 Available properties: <code>cube.style.background</code>, <code>cube.style.transform</code>, <code>cube.style.boxShadow</code></p>
        </div>
      </div>
    </main>
  );
}