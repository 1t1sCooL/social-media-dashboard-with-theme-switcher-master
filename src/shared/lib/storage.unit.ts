import { readStorage, writeStorage } from './storage';

const createStorage = () => {
  const data = new Map<string, string>();
  return {
    getItem: vi.fn((key: string) => data.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => void data.set(key, value)),
  };
};

const throwingStorage = {
  getItem: () => {
    throw new Error('SecurityError');
  },
  setItem: () => {
    throw new Error('QuotaExceededError');
  },
};

describe('storage helpers', () => {
  it('round-trips a value', () => {
    const storage = createStorage();
    writeStorage(storage, 'key', 'value');
    expect(readStorage(storage, 'key')).toBe('value');
  });

  it('returns null for a missing key or missing storage', () => {
    expect(readStorage(createStorage(), 'missing')).toBeNull();
    expect(readStorage(undefined, 'key')).toBeNull();
  });

  it('swallows storage errors', () => {
    expect(readStorage(throwingStorage, 'key')).toBeNull();
    expect(() => writeStorage(throwingStorage, 'key', 'value')).not.toThrow();
    expect(() => writeStorage(undefined, 'key', 'value')).not.toThrow();
  });
});
