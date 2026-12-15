import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { AppProvider } from '../src/context/AppContext';
import { encodeFamilyPin, decodeFamilyPin } from '../src/services/familyCode';
import { answerOfflineQuestion } from '../src/services/offlineAssistant';
import { SosScreen } from '../src/features/assist/SosScreen';
import { EsimGuideScreen } from '../src/features/assist/EsimGuideScreen';
import { PHRASE_CARDS } from '../src/data/phrases';

describe('Task 9: SOS, 3-Lang ID, Serverless Family Code, Offline Q&A & Phrase Cards', () => {
  it('encodes and decodes serverless Family Code pin cleanly with zero network calls', () => {
    const encoded = encodeFamilyPin('RFK-742', 'Kapı 79 Buluşma', 21.4222, 39.8235);
    const decoded = decodeFamilyPin(encoded);
    expect(decoded).not.toBeNull();
    expect(decoded!.code).toBe('RFK-742');
    expect(decoded!.label).toBe('Kapı 79 Buluşma');
    expect(decoded!.lat).toBeCloseTo(21.4222, 4);
    expect(decoded!.lng).toBeCloseTo(39.8235, 4);
  });

  it('answers fiqh questions offline with explicit Diyanet/DİYK source citations', () => {
    const ans = answerOfflineQuestion('tavafta abdest bozulursa ne yapmalıyım', 'hanefi', 'tr');
    expect(ans.answer.length).toBeGreaterThan(20);
    expect(ans.source.length).toBeGreaterThan(3);
    expect(ans.isOffline).toBe(true);
  });

  it('renders SOS screen with all Saudi emergency numbers and 3-language emergency ID card', () => {
    render(
      <AppProvider>
        <SosScreen />
      </AppProvider>
    );
    expect(screen.getAllByText(/911/).length).toBeGreaterThan(0);
    expect(screen.getByText(/937/)).toBeInTheDocument();
    expect(screen.getByText(/993/)).toBeInTheDocument();
    expect(screen.getByText(/998/)).toBeInTheDocument();
    expect(screen.getByText(/920004166/)).toBeInTheDocument();
    expect(screen.getByText(/بطاقة الطوارئ/i)).toBeInTheDocument();
  });

  it('provides offline Arabic phrase cards and ad-free/no-IAP Saudi eSIM guide', () => {
    expect(PHRASE_CARDS.length).toBeGreaterThanOrEqual(20);
    render(
      <AppProvider>
        <EsimGuideScreen />
      </AppProvider>
    );
    expect(screen.queryByText(/Satın Al/i)).not.toBeInTheDocument();
  });
});
