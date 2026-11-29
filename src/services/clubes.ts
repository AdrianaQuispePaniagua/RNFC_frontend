import type { Club } from '../types/Club';
import { obtenerJson } from './api';

const URL = '/api/clubs';

export function obtenerClubes(): Promise<Club[]> {
  return obtenerJson<Club[]>(URL);
}
