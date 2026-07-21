import { describe, it, expect, beforeEach, vi } from 'vitest';
import { loadJson, clearCache } from '../engine/utils.js';

describe('loadJson', () => {
  beforeEach(() => {
    clearCache();
    vi.restoreAllMocks();
  });

  it('returns parsed JSON on success', async () => {
    const mockData = { foo: 'bar' };
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    const result = await loadJson('data/test.json');
    expect(result).toEqual(mockData);
  });

  it('caches result and only fetches once for repeated calls', async () => {
    const mockData = { cached: true };
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    await loadJson('data/cached.json');
    await loadJson('data/cached.json');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('returns null on HTTP error', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: false, status: 404 });
    const result = await loadJson('data/missing.json');
    expect(result).toBeNull();
  });

  it('returns null on network error', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Network error'));
    const result = await loadJson('data/network-error.json');
    expect(result).toBeNull();
  });

  it('does not retry failed fetches (negative caching)', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Network error'));
    await loadJson('data/bad.json');
    await loadJson('data/bad.json');
    // fetch should only be called once — second call returns cached null
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('clearCache allows re-fetching', async () => {
    const mockData = { v: 1 };
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    await loadJson('data/refresh.json');
    clearCache();
    await loadJson('data/refresh.json');
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
