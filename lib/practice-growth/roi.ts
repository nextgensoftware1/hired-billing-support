/**
 * ROI calculator maths. Pure functions, shared by the UI and the unit tests.
 *
 * R = revenue per patient per month      C = direct cost per patient per month
 * N = additional active patients         M = months (average retention)
 * S = monthly service investment         A = monthly ad budget
 */
export type RoiInput = { R: number; C: number; N: number; M: number; S: number; A: number };

export type RoiResult = {
  revenue: number;      // R × N
  gross: number;        // (R − C) × N
  net: number;          // gross − (S + A)
  total: number;        // net × M
  roi: number | null;   // net ÷ (S + A); null when there is no cost
  breakEven: number | null; // ⌈(S + A) ÷ (R − C)⌉; 0 with no cost; null when margin ≤ 0
  margin: number;
  invest: number;
};

export function computeRoi({ R, C, N, M, S, A }: RoiInput): RoiResult {
  const margin = R - C;
  const invest = S + A;
  const gross = margin * N;
  const net = gross - invest;
  return {
    revenue: R * N,
    gross,
    net,
    total: net * M,
    roi: invest > 0 ? net / invest : null,
    breakEven: invest === 0 ? 0 : margin <= 0 ? null : Math.ceil(invest / margin - 1e-9),
    margin,
    invest,
  };
}

export type FieldRule = { min: number; max?: number; int?: boolean };

/** Parses a user-typed number ("$3,000" ok). Returns null when invalid for the rule. */
export function parseField(raw: string, rule: FieldRule): number | null {
  const clean = String(raw).replace(/[$,\s]/g, '');
  if (clean === '' || !/^\d*\.?\d+$/.test(clean)) return null;
  const v = Number(clean);
  if (!Number.isFinite(v) || v < rule.min) return null;
  if (rule.max !== undefined && v > rule.max) return null;
  if (rule.int && Math.floor(v) !== v) return null;
  return v;
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const pct = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 0 });

export const formatUsd = (v: number) => (v < 0 ? '−' : '') + usd.format(Math.abs(Math.round(v)));
export const formatSignedUsd = (v: number) => (v > 0 ? '+' : '') + formatUsd(v);
export const formatPct = (v: number) => (v > 0 ? '+' : '') + pct.format(v).replace('-', '−');
