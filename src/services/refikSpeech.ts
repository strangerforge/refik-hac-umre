import { registerPlugin } from '@capacitor/core';

export interface RefikSpeechPluginInterface {
  speak(options: { text: string; lang: string; rate: number }): Promise<{ done?: boolean }>;
  playAsset(options: { assetPath: string; rate: number }): Promise<{ done?: boolean }>;
  stop(): Promise<void>;
  openTtsSettings(): Promise<void>;
}

const nativePlugin = registerPlugin<RefikSpeechPluginInterface>('RefikSpeech');

export const RefikSpeech: RefikSpeechPluginInterface = {
  speak: (options) => nativePlugin.speak(options),
  playAsset: (options) => nativePlugin.playAsset(options),
  stop: () => nativePlugin.stop(),
  openTtsSettings: () => nativePlugin.openTtsSettings(),
};
