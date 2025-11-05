'use client'

import { useState } from 'react';
import { 
  IonContent, 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle,
  IonFab,
  IonFabButton,
  IonIcon,
  IonModal,
  IonButton,
  IonItem,
  IonLabel,
  IonList,
  setupIonicReact
} from '@ionic/react';
import { cube, close, play } from 'ionicons/icons';
import { useNativeFeatures, useTouchGestures } from '../hooks/useNativeFeatures';

// Initialize Ionic
setupIonicReact();

export default function IonicDiscoverPage() {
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

  // Sample video data for each cube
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
    <IonPage>
      <IonHeader translucent>
        <IonToolbar color="dark">
          <IonTitle>Turnt Nuwave</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="ion-padding">
        {/* Custom Galaxy Background */}
        <div className="custom-galaxy-background"></div>

        {/* Ionic Floating Action Buttons for 3D Cubes */}
        <IonFab vertical="top" horizontal="start" slot="fixed">
          <IonFabButton 
            color="primary" 
            className={`ionic-cube ionic-cube-1 ${clickedCube === 1 ? 'cube-clicked' : ''}`}
            onClick={() => handleCubeClick(1)}
          >
            <IonIcon icon={cube} />
          </IonFabButton>
        </IonFab>

        <IonFab vertical="center" horizontal="end" slot="fixed">
          <IonFabButton 
            color="secondary" 
            className={`ionic-cube ionic-cube-3 ${clickedCube === 3 ? 'cube-clicked' : ''}`}
            onClick={() => handleCubeClick(3)}
          >
            <IonIcon icon={cube} />
          </IonFabButton>
        </IonFab>

        <IonFab vertical="bottom" horizontal="center" slot="fixed">
          <IonFabButton 
            color="tertiary" 
            className={`ionic-cube ionic-cube-4 ${clickedCube === 4 ? 'cube-clicked' : ''}`}
            onClick={() => handleCubeClick(4)}
          >
            <IonIcon icon={cube} />
          </IonFabButton>
        </IonFab>

        <IonFab vertical="top" horizontal="end" slot="fixed">
          <IonFabButton 
            color="success" 
            className={`ionic-cube ionic-cube-6 ${clickedCube === 6 ? 'cube-clicked' : ''}`}
            onClick={() => handleCubeClick(6)}
          >
            <IonIcon icon={cube} />
          </IonFabButton>
        </IonFab>

        <IonFab vertical="center" horizontal="start" slot="fixed">
          <IonFabButton 
            color="warning" 
            className={`ionic-cube ionic-cube-9 ${clickedCube === 9 ? 'cube-clicked' : ''}`}
            onClick={() => handleCubeClick(9)}
          >
            <IonIcon icon={cube} />
          </IonFabButton>
        </IonFab>

        {/* Ionic Modal for Reel Viewer */}
        <IonModal isOpen={showReelViewer} onDidDismiss={closeReelViewer}>
          <IonHeader>
            <IonToolbar color="dark">
              <IonTitle>Cube Reels</IonTitle>
              <IonButton 
                fill="clear" 
                slot="end" 
                onClick={closeReelViewer}
              >
                <IonIcon icon={close} />
              </IonButton>
            </IonToolbar>
          </IonHeader>
          
          <IonContent className="ion-padding">
            {selectedCubeReels && (
              <IonList>
                <IonItem>
                  <IonIcon icon={play} slot="start" />
                  <IonLabel>
                    <h2>Front View</h2>
                    <p>Video: {selectedCubeReels.front}</p>
                  </IonLabel>
                </IonItem>
                
                <IonItem>
                  <IonIcon icon={play} slot="start" />
                  <IonLabel>
                    <h2>Back View</h2>
                    <p>Video: {selectedCubeReels.back}</p>
                  </IonLabel>
                </IonItem>
                
                <IonItem>
                  <IonIcon icon={play} slot="start" />
                  <IonLabel>
                    <h2>Left View</h2>
                    <p>Video: {selectedCubeReels.left}</p>
                  </IonLabel>
                </IonItem>
                
                <IonItem>
                  <IonIcon icon={play} slot="start" />
                  <IonLabel>
                    <h2>Right View</h2>
                    <p>Video: {selectedCubeReels.right}</p>
                  </IonLabel>
                </IonItem>
              </IonList>
            )}
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
}