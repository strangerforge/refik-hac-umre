import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.refik.hacumre',
  appName: 'Refik: Hac & Umre Arkadaşı',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    backgroundColor: '#0F1D3A',
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_refik',
      iconColor: '#D4A238',
    },
  },
};

export default config;
