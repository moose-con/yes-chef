import { useEffect, useState } from 'react';
import { load } from './storage';

// Per-device preferences: NOT synced, NOT exported. The Ollama address differs per device
// (Mac: http://localhost:11434; iPhone: the Tailscale https address), and so may text size.

export type TextSize = 'standard' | 'large';
export interface DevicePrefs {
  aiPrimary: string;
  aiBackup: string;
  textSize: TextSize;
  installHintDismissed: boolean;
}

const KEY = 'yes-chef-device:v1';

export const isIOS = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

function defaults(): DevicePrefs {
  // Carry over an address set before addresses became per-device (Phase 4), if it wasn't the default.
  const old = load().settings.aiEndpoint;
  const carried = old && old !== 'http://localhost:11434' ? old : '';
  return {
    aiPrimary: isIOS() ? carried : carried || 'http://localhost:11434',
    aiBackup: '',
    textSize: 'standard',
    installHintDismissed: false
  };
}

export function loadDevice(): DevicePrefs {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaults(), ...JSON.parse(raw) } : defaults();
  } catch {
    return defaults();
  }
}

const listeners = new Set<(p: DevicePrefs) => void>();

export function saveDevice(patch: Partial<DevicePrefs>) {
  const next = { ...loadDevice(), ...patch };
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l(next));
}

export function useDevice(): DevicePrefs {
  const [p, setP] = useState(loadDevice);
  useEffect(() => {
    listeners.add(setP);
    return () => void listeners.delete(setP);
  }, []);
  return p;
}

/** The addresses to try, in order. */
export const aiEndpoints = (p: DevicePrefs) => [p.aiPrimary, p.aiBackup].map((s) => s.trim()).filter(Boolean);
