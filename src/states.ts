/** ISO 3166-2:IN codes (without the `IN-` prefix) for all states and union territories. */
export const STATES = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CH: 'Chandigarh',
  CT: 'Chhattisgarh',
  DH: 'Dadra and Nagar Haveli and Daman and Diu',
  DL: 'Delhi',
  GA: 'Goa',
  GJ: 'Gujarat',
  HP: 'Himachal Pradesh',
  HR: 'Haryana',
  JH: 'Jharkhand',
  JK: 'Jammu and Kashmir',
  KA: 'Karnataka',
  KL: 'Kerala',
  LA: 'Ladakh',
  LD: 'Lakshadweep',
  MH: 'Maharashtra',
  ML: 'Meghalaya',
  MN: 'Manipur',
  MP: 'Madhya Pradesh',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OR: 'Odisha',
  PB: 'Punjab',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TG: 'Telangana',
  TN: 'Tamil Nadu',
  TR: 'Tripura',
  UP: 'Uttar Pradesh',
  UT: 'Uttarakhand',
  WB: 'West Bengal',
} as const;

export type StateCode = keyof typeof STATES;

/**
 * States and union territories with bank holiday data for at least one year: all those
 * that have their own RBI regional office. Use `supportedStatesIn(year)` for one year.
 */
export const SUPPORTED_STATES = [
  'AP', 'AR', 'AS', 'BR', 'CH', 'CT', 'DL', 'GA', 'GJ', 'HP', 'JH', 'JK', 'KA', 'KL', 'MH',
  'ML', 'MN', 'MP', 'MZ', 'NL', 'OR', 'RJ', 'SK', 'TG', 'TN', 'TR', 'UP', 'UT', 'WB',
] as const satisfies readonly StateCode[];

/** Supported states whose RBI list for a year isn't published yet. */
const PENDING: Readonly<Record<number, readonly SupportedStateCode[]>> = {
  2027: ['CH', 'MP'],
};

export function isPending(year: number, state: SupportedStateCode): boolean {
  return PENDING[year]?.includes(state) ?? false;
}

/**
 * A state code this release has bank holiday data for. Functions that take a state use
 * this type, so passing e.g. `'PB'` is a TypeScript error instead of a runtime one.
 * Widens automatically as states are added to `SUPPORTED_STATES`.
 */
export type SupportedStateCode = (typeof SUPPORTED_STATES)[number];

export function isSupportedState(value: string): value is SupportedStateCode {
  return (SUPPORTED_STATES as readonly string[]).includes(value);
}

export function isStateCode(value: string): value is StateCode {
  return Object.prototype.hasOwnProperty.call(STATES, value);
}
