export type CounterMode = 'umrah_tawaf' | 'nafile_tawaf' | 'say';

export const KAABA_CENTER = { lat: 21.422487, lng: 39.826206 };
export const SAFA_POINT = { lat: 21.4216, lng: 39.8273 };
export const MARWA_POINT = { lat: 21.4252, lng: 39.8271 };

export interface GpsSample {
  lat: number;
  lng: number;
  accuracy: number;
  timestamp: number;
}

export interface TawafEngineState {
  mode: CounterMode;
  startedAt: number;
  lapStartedAt: number;
  completedLaps: number;
  targetLaps: number;
  lapProgressPct: number;
  cumulativeSweepDeg: number;
  lastAngleDeg: number | null;
  lastValidPoint: GpsSample | null;
  ruknYamaniAlertedInLap: boolean;
  justHitRuknYamani: boolean;
  justCompletedLap: boolean;
  isPaused: boolean;
  autoPausedStillness: boolean;
  gpsWeakWarning: boolean;
  lastAccuracyMeters: number | null;
  distanceMeters: number;
  remainingToTargetMeters: number;
  stepsCount: number;
  sayDirection: 'safa_to_marwa' | 'marwa_to_safa';
  sayLastEndpoint: 'safa' | 'marwa' | null;
  lapDurations: number[];
}

export function haversineMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6_371_000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function createTawafState(mode: CounterMode, now = Date.now()): TawafEngineState {
  return {
    mode,
    startedAt: now,
    lapStartedAt: now,
    completedLaps: 0,
    targetLaps: 7,
    lapProgressPct: 0,
    cumulativeSweepDeg: 0,
    lastAngleDeg: null,
    lastValidPoint: null,
    ruknYamaniAlertedInLap: false,
    justHitRuknYamani: false,
    justCompletedLap: false,
    isPaused: false,
    autoPausedStillness: false,
    gpsWeakWarning: false,
    lastAccuracyMeters: null,
    distanceMeters: 0,
    remainingToTargetMeters: mode === 'say' ? 394 : 0,
    stepsCount: 0,
    sayDirection: 'safa_to_marwa',
    sayLastEndpoint: null,
    lapDurations: [],
  };
}

export function processGpsPoint(
  prev: TawafEngineState,
  sample: GpsSample
): TawafEngineState {
  const base: TawafEngineState = {
    ...prev,
    justHitRuknYamani: false,
    justCompletedLap: false,
    lastAccuracyMeters: Math.round(sample.accuracy),
  };

  if (prev.isPaused || prev.completedLaps >= prev.targetLaps) {
    return base;
  }

  // Reject noisy indoor GPS (>35m accuracy)
  if (sample.accuracy > 35) {
    return { ...base, gpsWeakWarning: true };
  }

  // Reject impossible teleport/drift jumps (>18 m/s & >60m) in BOTH Tawaf and Sa'y
  let stepDist = 0;
  if (prev.lastValidPoint) {
    stepDist = haversineMeters(
      prev.lastValidPoint.lat,
      prev.lastValidPoint.lng,
      sample.lat,
      sample.lng
    );
    const dtSec = Math.max(0.5, (sample.timestamp - prev.lastValidPoint.timestamp) / 1000);
    if (stepDist / dtSec > 18 && stepDist > 60) {
      return { ...base, gpsWeakWarning: true };
    }
  }

  const nextDistance = prev.distanceMeters + stepDist;
  const estNewSteps = Math.round(stepDist / 0.72);
  const autoPausedStillness = Boolean(prev.lastValidPoint && stepDist < 1.2);

  if (prev.mode === 'say') {
    const distToSafa = haversineMeters(sample.lat, sample.lng, SAFA_POINT.lat, SAFA_POINT.lng);
    const distToMarwa = haversineMeters(sample.lat, sample.lng, MARWA_POINT.lat, MARWA_POINT.lng);
    const threshold = 45;

    let sayLastEndpoint = prev.sayLastEndpoint;
    let sayDirection = prev.sayDirection;
    let completedLaps = prev.completedLaps;
    let lapStartedAt = prev.lapStartedAt;
    const lapDurations = [...prev.lapDurations];
    let justCompletedLap = false;

    if (!sayLastEndpoint) {
      if (distToSafa <= threshold) {
        sayLastEndpoint = 'safa';
        sayDirection = 'safa_to_marwa';
      } else if (distToMarwa <= threshold) {
        sayLastEndpoint = 'marwa';
        sayDirection = 'marwa_to_safa';
      }
    } else if (sayLastEndpoint === 'safa' && distToMarwa <= threshold) {
      completedLaps = Math.min(prev.targetLaps, prev.completedLaps + 1);
      lapDurations.push(Math.max(1, Math.round((sample.timestamp - lapStartedAt) / 1000)));
      lapStartedAt = sample.timestamp;
      sayLastEndpoint = 'marwa';
      sayDirection = 'marwa_to_safa';
      justCompletedLap = true;
    } else if (sayLastEndpoint === 'marwa' && distToSafa <= threshold) {
      completedLaps = Math.min(prev.targetLaps, prev.completedLaps + 1);
      lapDurations.push(Math.max(1, Math.round((sample.timestamp - lapStartedAt) / 1000)));
      lapStartedAt = sample.timestamp;
      sayLastEndpoint = 'safa';
      sayDirection = 'safa_to_marwa';
      justCompletedLap = true;
    }

    const remainingToTargetMeters = Math.round(
      sayDirection === 'safa_to_marwa' ? distToMarwa : distToSafa
    );
    const lapProgressPct = Math.max(
      0,
      Math.min(100, Math.round(((394 - Math.min(394, remainingToTargetMeters)) / 394) * 100))
    );

    return {
      ...base,
      gpsWeakWarning: false,
      autoPausedStillness,
      lastValidPoint: sample,
      distanceMeters: nextDistance,
      stepsCount: prev.stepsCount + estNewSteps,
      sayLastEndpoint,
      sayDirection,
      completedLaps,
      lapStartedAt,
      lapDurations,
      justCompletedLap,
      remainingToTargetMeters,
      lapProgressPct,
    };
  }

  // Tawaf mode: signed counter-clockwise angular sweep around KAABA_CENTER (cancels indoor jitter)
  const angleDeg =
    ((Math.atan2(sample.lat - KAABA_CENTER.lat, sample.lng - KAABA_CENTER.lng) * 180) / Math.PI +
      360) %
    360;

  let sweep = prev.cumulativeSweepDeg;
  if (prev.lastAngleDeg !== null && !autoPausedStillness) {
    let delta = angleDeg - prev.lastAngleDeg;
    if (delta < -180) delta += 360;
    if (delta > 180) delta -= 360;
    // Signed accumulation prevents back-and-forth indoor GPS jitter from fabricating laps
    if (Math.abs(delta) < 95) {
      sweep = Math.max(0, sweep + delta);
    }
  }

  let ruknYamaniAlertedInLap = prev.ruknYamaniAlertedInLap;
  let justHitRuknYamani = false;
  if (!ruknYamaniAlertedInLap && sweep >= 245 && sweep < 350) {
    ruknYamaniAlertedInLap = true;
    justHitRuknYamani = true;
  }

  let completedLaps = prev.completedLaps;
  let lapStartedAt = prev.lapStartedAt;
  const lapDurations = [...prev.lapDurations];
  let justCompletedLap = false;

  if (sweep >= 350) {
    completedLaps = Math.min(prev.targetLaps, prev.completedLaps + 1);
    lapDurations.push(Math.max(1, Math.round((sample.timestamp - lapStartedAt) / 1000)));
    lapStartedAt = sample.timestamp;
    sweep = Math.max(0, sweep - 360);
    ruknYamaniAlertedInLap = false;
    justCompletedLap = true;
  }

  const lapProgressPct = Math.max(0, Math.min(100, Math.round((sweep / 360) * 100)));

  return {
    ...base,
    gpsWeakWarning: false,
    autoPausedStillness,
    lastValidPoint: sample,
    lastAngleDeg: angleDeg,
    cumulativeSweepDeg: sweep,
    completedLaps,
    lapStartedAt,
    lapDurations,
    lapProgressPct,
    ruknYamaniAlertedInLap,
    justHitRuknYamani,
    justCompletedLap,
    distanceMeters: nextDistance,
    stepsCount: prev.stepsCount + estNewSteps,
  };
}

export function incrementManualLap(prev: TawafEngineState, now = Date.now()): TawafEngineState {
  if (prev.completedLaps >= prev.targetLaps) return prev;
  const lapDuration = Math.max(1, Math.round((now - prev.lapStartedAt) / 1000));
  const nextLaps = prev.completedLaps + 1;
  return {
    ...prev,
    completedLaps: nextLaps,
    lapStartedAt: now,
    cumulativeSweepDeg: 0,
    lapProgressPct: 0,
    ruknYamaniAlertedInLap: false,
    justHitRuknYamani: false,
    justCompletedLap: true,
    sayDirection:
      prev.mode === 'say'
        ? nextLaps % 2 === 0
          ? 'safa_to_marwa'
          : 'marwa_to_safa'
        : prev.sayDirection,
    lapDurations: [...prev.lapDurations, lapDuration],
  };
}

export function undoLap(prev: TawafEngineState): TawafEngineState {
  if (prev.completedLaps <= 0) return prev;
  const nextLaps = prev.completedLaps - 1;
  return {
    ...prev,
    completedLaps: nextLaps,
    cumulativeSweepDeg: 0,
    lapProgressPct: 0,
    ruknYamaniAlertedInLap: false,
    justCompletedLap: false,
    lapDurations: prev.lapDurations.slice(0, -1),
  };
}

export function toggleWuduPause(prev: TawafEngineState, now = Date.now()): TawafEngineState {
  return {
    ...prev,
    isPaused: !prev.isPaused,
    lapStartedAt: prev.isPaused ? now : prev.lapStartedAt,
  };
}

export function incrementStep(prev: TawafEngineState, delta = 1): TawafEngineState {
  if (prev.isPaused || prev.completedLaps >= prev.targetLaps) return prev;
  return {
    ...prev,
    stepsCount: prev.stepsCount + Math.max(0, delta),
  };
}
