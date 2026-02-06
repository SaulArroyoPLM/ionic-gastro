import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.gastros.app', // 👈 Cambia esto
  appName: 'appGastros',
  webDir: 'www',
  bundledWebRuntime: false,

  ios: {
    contentInset: 'always'
  }
};

export default config;
