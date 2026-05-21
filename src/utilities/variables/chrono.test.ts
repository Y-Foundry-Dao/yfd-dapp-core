import {
  calculateAverageSecondsPerBlock,
  CHAIN_SECONDS_PER_BLOCK,
  getChainChrono
} from './chrono';

describe('chrono block timing helpers', () => {
  it('calculates average seconds per block from sampled block times', () => {
    expect(
      calculateAverageSecondsPerBlock(
        '2026-01-01T00:10:00.000Z',
        '2026-01-01T00:00:00.000Z',
        100
      )
    ).toBe(6);
  });

  it('falls back to the default seconds per block for invalid samples', () => {
    expect(
      calculateAverageSecondsPerBlock(
        'not-a-date',
        '2026-01-01T00:00:00.000Z',
        100
      )
    ).toBe(CHAIN_SECONDS_PER_BLOCK);
    expect(
      calculateAverageSecondsPerBlock(
        '2026-01-01T00:00:00.000Z',
        '2026-01-01T00:10:00.000Z',
        100
      )
    ).toBe(CHAIN_SECONDS_PER_BLOCK);
    expect(
      calculateAverageSecondsPerBlock(
        '2026-01-01T00:10:00.000Z',
        '2026-01-01T00:00:00.000Z',
        0
      )
    ).toBe(CHAIN_SECONDS_PER_BLOCK);
  });

  it('recomputes block durations from a dynamic seconds-per-block value', () => {
    const sixSecondChrono = getChainChrono(6);
    const fiveSecondChrono = getChainChrono(5);

    expect(sixSecondChrono.CHAIN_BLOCK_ONE_MONTH).toBe(403200);
    expect(fiveSecondChrono.CHAIN_BLOCK_ONE_MONTH).toBe(483840);
    expect(fiveSecondChrono.DEFAULT_YFD_LOCK_DURATION).toBeGreaterThan(
      sixSecondChrono.DEFAULT_YFD_LOCK_DURATION
    );
  });
});
