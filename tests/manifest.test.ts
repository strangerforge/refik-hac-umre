import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const MANIFEST_PATH = resolve(process.cwd(), 'android/app/src/main/AndroidManifest.xml');

describe('Task 1: AndroidManifest Permission Guard', () => {
  it('exists and declares required permissions while forbidding privacy-invasive permissions', () => {
    expect(existsSync(MANIFEST_PATH)).toBe(true);
    const xml = readFileSync(MANIFEST_PATH, 'utf8');

    expect(xml).toContain('android.permission.ACCESS_FINE_LOCATION');
    expect(xml).toContain('android.permission.VIBRATE');
    expect(xml).toContain('android.permission.WAKE_LOCK');

    expect(xml).not.toContain('android.permission.READ_CONTACTS');
    expect(xml).not.toContain('android.permission.READ_SMS');
    expect(xml).not.toContain('android.permission.READ_CALL_LOG');
    expect(xml).not.toContain('android.permission.ACCESS_BACKGROUND_LOCATION');
  });
});
