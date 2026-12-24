import { describe, expect, it } from 'vitest';
import { calcTime, convertMoney } from './helpers';

describe('movie formatting', () => {
  it('formats runtime in hours and minutes', () => {
    expect(calcTime(122)).toBe('2h 2m');
  });
  it('formats the budget in dollars', () => {
    expect(convertMoney(1000)).toBe('$1,000');
  });
});
