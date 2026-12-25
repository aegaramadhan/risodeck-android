import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.github.risodeck.studio',
  appName: 'RisoDeck',
  webDir: 'dist',
  android: {
    backgroundColor: '#0a0a0c',
    allowMixedContent: false
  }
};

export default config;
