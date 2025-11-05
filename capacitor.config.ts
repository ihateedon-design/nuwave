import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.turntnuwave.app',
  appName: 'Turnt Nuwave',
  webDir: 'out',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      backgroundColor: "#000000",
      androidSpinnerStyle: "large",
      iosSpinnerStyle: "small",
      showSpinner: true,
      spinnerColor: "#00ccff"
    },
    StatusBar: {
      style: "dark",
      backgroundColor: "#000000"
    }
  }
};

export default config;
