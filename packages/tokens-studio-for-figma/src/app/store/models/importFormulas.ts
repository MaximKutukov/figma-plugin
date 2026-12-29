import { TokenTypes } from '@/constants/TokenTypes';
import { ColorSpaceTypes } from '@/constants/ColorSpaceTypes';
import { ColorModifierTypes } from '@/constants/ColorModifierTypes';
import type { ColorModifier } from '@/types/Modifier';
import type { VariableToCreateToken as Incoming } from '@/types/payloads';
import type { SingleToken } from '@/types/tokens';
import { convertModifiedColorToHex } from '@/utils/convertModifiedColorToHex';

// The UI kit uses the same scale in each base mode. Only link a literal
// when both the name and the calculated value match in that mode.
const scale = new Map<string, string>([
  ['size.xs', '{size.base}*0.5'],
  ['size.2xs', '{size.base}*0.25'],
  ['size.s', '{size.base}*0.75'],
  ['size.l', '{size.base}*1.5'],
  ['size.xl', '{size.base}*2'],
  ['size.2xl', '{size.base}*2.5'],
  ['size.3xl', '{size.base}*3'],
  ['size.4xl', '{size.base}*4'],
  ['size.5xl', '{size.base}*5'],
  ['size.6xl', '{size.base}*6'],
  ['size.7xl', '{size.base}*7'],
  ['size.8xl', '{size.base}*8'],
  ['size.9xl', '{size.base}*9'],
  ['size.10xl', '{size.base}*10'],
  ['spacing.xs', '{spacing.base}*0.5'],
  ['spacing.2xs', '{spacing.base}*0.25'],
  ['spacing.s', '{spacing.base}*0.75'],
  ['spacing.l', '{spacing.base}*1.5'],
  ['spacing.xl', '{spacing.base}*2'],
  ['spacing.2xl', '{spacing.base}*2.5'],
  ['spacing.3xl', '{spacing.base}*3'],
  ['spacing.4xl', '{spacing.base}*4'],
  ['spacing.5xl', '{spacing.base}*5'],
  ['spacing.6xl', '{spacing.base}*6'],
  ['spacing.7xl', '{spacing.base}*7'],
  ['spacing.8xl', '{spacing.base}*8'],
  ['spacing.9xl', '{spacing.base}*9'],
  ['spacing.10xl', '{spacing.base}*10'],
  ['border-radius.full', '{border-radius.base}*100'],
  ['border-radius.xs', '{border-radius.m} *0.25'],
  ['border-radius.s', '{border-radius.m} *0.5'],
  ['border-radius.l', '{border-radius.base}*1.5'],
  ['border-radius.xl', '{border-radius.base}*2'],
  ['border-radius.2xl', '{border-radius.base}*3'],
  ['border-radius.3xl', '{border-radius.base}*4'],
  ['border-width.s', '{border-width.base}*0.5'],
  ['border-width.l', '{border-width.base}*2'],
  ['border-width.xl', '{border-width.base}*3'],
  ['border-width.2xl', '{border-width.base}*4'],
  ['font.size.display-xl', '{font.size.base}*2.5'],
  ['font.size.display-l', '{font.size.base}*2'],
  ['font.size.display-m', '{font.size.base}*1.75'],
  ['font.size.display-s', '{font.size.base}*1.625'],
  ['font.size.heading-l', '{font.size.base}*1.5'],
  ['font.size.heading-m', '{font.size.base}*1.25'],
  ['font.size.body-m', '{font.size.base}*0.875'],
  ['font.size.caption-m', '{font.size.base}*0.75'],
  ['font.size.caption-s', '{font.size.base}*0.625'],
  ['font.line-height.display-xl', '{font.line-height.base}*3'],
  ['font.line-height.display-l', '{font.line-height.base}*2.5'],
  ['font.line-height.display-m', '{font.line-height.base}*2.25'],
  ['font.line-height.display-s', '{font.line-height.base}*2'],
  ['font.line-height.heading-l', '{font.line-height.base}*2'],
  ['font.line-height.heading-m', '{font.line-height.base}*1.75'],
  ['font.line-height.heading-s', '{font.line-height.base}*1.375'],
  ['font.line-height.body-m', '{font.line-height.base}*1.25'],
  ['font.line-height.caption-s', '{font.line-height.base}*0.75'],
]);

const shades = new Map<string, number>([
  ['0', 1], ['25', 0.95], ['50', 0.9], ['75', 0.8], ['100', 0.75],
  ['200', 0.5], ['300', 0.35], ['400', 0.2], ['500', 0],
  ['600', -0.15], ['700', -0.3], ['800', -0.4], ['900', -0.5],
]);

function hex(input: unknown) {
  const value = String(input).toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(value)) return value.replace(/[0-9a-f]/g, '$&$&');
  return /^#[0-9a-f]{6}$/.test(value) ? value : '';
}

function linkColor(token: Incoming, byName: Map<string, Incoming>): Incoming {
  const match = /^(color\..+)-(\d+)$/.exec(token.name);
  if (!match) return token;
  const base = byName.get(match[1]);
  const amount = shades.get(match[2]);
  if (amount === undefined || base?.type !== TokenTypes.COLOR) return token;
  const from = hex(base.value);
  const to = hex(token.value);
  if (!from || !to) return token;
  const value = `{${base.name}}`;
  if (!amount) return from === to ? { ...token, value } : token;
  const modify: ColorModifier = {
    type: amount > 0 ? ColorModifierTypes.LIGHTEN : ColorModifierTypes.DARKEN,
    value: String(Math.abs(amount)),
    space: amount > 0 ? ColorSpaceTypes.SRGB : ColorSpaceTypes.LCH,
  };
  if (hex(convertModifiedColorToHex(from, modify)) !== to) return token;
  return { ...token, value, $extensions: { ...token.$extensions, 'studio.tokens': { modify } } };
}

export function linkBaseToken(token: Incoming, byName: Map<string, Incoming>, old?: SingleToken): Incoming {
  if (!/^base\/[^/]+$/.test(token.parent) || String(token.value).includes('{')) return token;
  // Variables only expose the rendered value of a formula. An explicit Figma
  // alias (handled above) takes priority, but a literal must not flatten it.
  if (old && old.type === token.type && typeof old.value === 'string'
    && (/^\{[^{}]+\}\s*\*/.test(old.value) || old.$extensions?.['studio.tokens']?.modify)) {
    const modify = old.$extensions?.['studio.tokens']?.modify;
    const linked = { ...token, value: old.value };
    return modify ? { ...linked, $extensions: { ...token.$extensions, 'studio.tokens': { modify } } } : linked;
  }
  if (token.type === TokenTypes.COLOR) return linkColor(token, byName);
  let formula = scale.get(token.name);
  if (!formula) return token;
  if (token.parent === 'base/demo') formula = formula.replace('{border-radius.m} *', '{border-radius.base}*');
  const match = /^\{(.+)\}\s*\*([0-9.]+)$/.exec(formula);
  if (!match) return token;
  let base = byName.get(match[1]);
  const alias = /^\{([^{}]+)\}$/.exec(String(base?.value));
  if (alias) base = byName.get(alias[1]);
  if (!base || base.type !== token.type) return token;
  const unit = /^(-?[\d.]+)(px|rem)?$/;
  const a = unit.exec(String(base.value));
  const b = unit.exec(String(token.value));
  if (!a || !b || a[2] !== b[2] || !Number(a[1])) return token;
  return Math.abs(Number(a[1]) * Number(match[2]) - Number(b[1])) < 1e-8 ? { ...token, value: formula } : token;
}
