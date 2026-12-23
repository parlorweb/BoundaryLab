import type { StudyState } from '../types';
import { Storage } from './storage';
import { mergeStudyState, readStudyState } from './sync';

const APP = 'boundarylab';
const VERSION = 1;

export function createBackup(state: StudyState, now = new Date()): string {
  return JSON.stringify({ app: APP, version: VERSION, exportedAt: now.toISOString(), ...state }, null, 2);
}

/** Throws an Error whose message is ready to show. */
export function parseBackup(contents: string): StudyState {
  let file: unknown;
  try {
    file = JSON.parse(contents);
  } catch {
    throw new Error('That file is not readable JSON. Choose a file exported from BoundaryLab.');
  }
  const { app, version, progress } = (file ?? {}) as Record<string, unknown>;
  if (app !== APP || typeof version !== 'number' || typeof progress !== 'object' || progress === null || Array.isArray(progress)) {
    throw new Error('That is not a BoundaryLab backup. Choose a file exported from BoundaryLab.');
  }
  if (version > VERSION) throw new Error('That backup came from a newer version of BoundaryLab. Reload this page and try again.');
  const state = readStudyState(file);
  if (Object.keys(progress).length > 0 && Object.keys(state.progress).length === 0) {
    throw new Error('That backup is damaged: none of its answers could be read. Nothing was changed.');
  }
  return state;
}

export function downloadBackup(): void {
  const now = new Date();
  const url = URL.createObjectURL(new Blob([createBackup(Storage.getStudyState(), now)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  link.download = `boundarylab-progress-${day}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export interface ImportResult {
  /** Answer records in the file. */
  found: number;
  /** Of those, how many were new here or further along than this browser's. */
  updated: number;
}

/** Merges a backup into this browser with the sign-in rules, so an old file never replaces newer answers. */
export function importBackup(contents: string): ImportResult {
  const backup = parseBackup(contents);
  const local = Storage.getStudyState();
  const merged = mergeStudyState(local, backup);
  try {
    Storage.replaceStudyState(merged);
  } catch {
    throw new Error('This browser has no room left for that backup. Nothing was changed.');
  }
  return {
    found: Object.keys(backup.progress).length,
    updated: Object.keys(merged.progress).filter((key) => merged.progress[key] !== local.progress[key]).length,
  };
}
