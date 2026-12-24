// capacitor.config.ts
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.radioplayer', // Use your own before publishing: see docs/app.md
  appName: 'TecnoSoul Radio Player',
  webDir: 'dist/spa',
  server: {
    androidScheme: 'http' // Important: prevents data loss on upgrade
  },
  plugins: {
    // Future plugin configurations go here
  }
};

export default config;