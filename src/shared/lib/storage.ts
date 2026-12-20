type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

export const readStorage = (storage: StorageLike | undefined, key: string): string | null => {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
};

export const writeStorage = (storage: StorageLike | undefined, key: string, value: string): void => {
  try {
    storage?.setItem(key, value);
  } catch {
    // Storage can be disabled (Safari private mode, blocked cookies) — the theme still applies.
  }
};
