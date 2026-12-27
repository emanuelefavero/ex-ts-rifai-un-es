import type { Politician } from './types';

const isRecord = (data: unknown): data is Record<string, unknown> =>
  typeof data === 'object' && data !== null && !Array.isArray(data);

const isPolitician = (data: unknown): data is Politician =>
  isRecord(data) &&
  typeof data.id === 'number' &&
  typeof data.name === 'string' &&
  typeof data.image === 'string' &&
  typeof data.position === 'string' &&
  typeof data.biography === 'string';

export const isPoliticians = (data: unknown): data is Politician[] =>
  Array.isArray(data) && data.every(isPolitician);
