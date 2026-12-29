import { TokenTypes } from '@/constants/TokenTypes';
import { linkBaseToken } from './importFormulas';

const parent = 'base/default';
const color = (name: string, value: string) => ({ name, value, type: TokenTypes.COLOR, parent });

it('restores a matching ramp and keeps a custom literal or explicit alias', () => {
  const base = color('color.pink', '#e74694');
  const palette = new Map([[base.name, base]]);
  const link = (value: string) => linkBaseToken(color('color.pink-400', value), palette);
  expect(link('#ec6ba9')).toMatchObject({
    value: '{color.pink}',
    $extensions: { 'studio.tokens': { modify: { type: 'lighten', value: '0.2', space: 'srgb' } } },
  });
  expect(link('#abcdef').value).toBe('#abcdef');
  expect(link('{custom.color}').value).toBe('{custom.color}');
});

it('matches only the current scale and unit', () => {
  const base = { parent, type: TokenTypes.SPACING, name: 'spacing.base', value: '8px' };
  const lookup = new Map([[base.name, base]]);
  const link = (value: string) => linkBaseToken({ ...base, name: 'spacing.l', value }, lookup);
  expect(link('12px').value).toBe('{spacing.base}*1.5');
  expect(link('12rem').value).toBe('12rem');
  expect(link('13px').value).toBe('13px');
});
