# Changelog

## 0.6.0 (2026-12-23)

### Added
- **23 more states and union territories**, for 29 in total: AP, AR, AS, BR, CH, CT, GA, GJ, HP, JH, JK, ML, MN, MP, MZ, NL, OR, RJ, SK, TG, TR, UP and UT join DL, KA, KL, MH, TN and WB. Bank dates match the official RBI holiday matrix exactly, for 2026 and 2027.
- `supportedStatesIn(year)`: the states with data for one year.

### Good to know
- **MP and CH have 2026 only.** The RBI hasn't published their 2027 lists, so 2027 calls throw a `RangeError`. `upcomingHolidays` stops at the end of 2026 for them.
- PB, HR, PY, LA, AN, LD and DH aren't covered: the RBI has no separate office list for them.
- `'ALL'` in `bank` now means all states with an RBI list for that year. Some entries that said `'ALL'` (such as Good Friday) now list their states, because not every new state observes them.
- Bank results for the original six states are unchanged.
- The `SupportedStateCode` type is wider. A TypeScript `Record<SupportedStateCode, …>` or exhaustive `switch` needs the new codes.

## 0.5.0 (2026-12-23)

### Fixed
**2027 bank holidays now match the official RBI 2027 holiday matrix** for all six states. Before, they were inferred from the 2026 pattern, and five of the six states had wrong dates. Maharashtra was already correct. If you use 2027 dates, please upgrade.

| State | Now a bank holiday | No longer a bank holiday |
|---|---|---|
| DL | – | 14 Apr |
| KA | 15 Jan, 29 Sep, 28 Oct, 16 Nov | 14 Jan, 19 Apr, 29 Oct |
| KL | 15 Apr, 14 Aug, 24 Aug, 28 Aug, 15 Sep, 22 Sep, 28 Oct | 25 Aug, 8 Oct, 29 Oct |
| TN | 22 Jan, 15 Jun, 28 Oct | 16 Jun, 29 Oct |
| WB | 29 Sep, 15 Oct, 28 Oct, 4 Nov | 29 Oct |

The biggest change: for Diwali 2027, banks in KA, KL, TN and WB close on **28 October**, not 29 October. DL and MH close on 29 October.

### Changed
- For 2027, `states` follows the same split, so `getHolidays(2027, { state: 'TN' })` lists Deepavali on 28 October.
- Dates now confirmed by the RBI are no longer `tentative`. Islamic festivals still are, because they depend on moon sighting.

### Added
- `test/rbi-2027.test.ts`: an exact two-way match against the RBI 2027 list for each state.

## 0.4.0 (2026-11-18)

Thanks to a reader of the Medium write-up who pointed out both issues.

### Fixed
- **`Date` inputs are now read as the calendar date in India (IST).** Before, a `Date` was read in the time zone of the machine running the code. On a UTC server, which is most cloud hosting, 00:30 IST on Holi (4 Mar 2026) was checked as 3 March, so `isBankHoliday(…, 'DL')` wrongly returned `false`. Results are now the same in every time zone. `YYYY-MM-DD` strings were never affected.

### Changed
- **State parameters are typed as `SupportedStateCode`** (`'DL' | 'KA' | 'KL' | 'MH' | 'TN' | 'WB'`) instead of all 36 `StateCode`s, so passing a state without data (e.g. `'GJ'`) is a TypeScript error. The runtime `RangeError` stays for JavaScript callers.
- `toISODate` now throws a clear `TypeError` for values that are neither a string nor a `Date`.

### Added
- `SupportedStateCode` type and `isSupportedState()` type guard.
- Tests that run the date checks under six server time zones (UTC, IST, New York, Berlin, UTC+14, UTC−11), and compile-time tests for the state types. `npm test` now type-checks the tests too.

### Upgrading
- If you pass `Date` objects created in a time zone east of India (e.g. local midnight in Japan or Australia), they may now resolve to the previous day, which is the correct date in India. Pass `YYYY-MM-DD` strings to be explicit.
- TypeScript: a variable typed as `StateCode` must be narrowed with `isSupportedState()` before calling bank functions.

## 0.3.1 (2026-11-17)
- Added `repository`, `homepage` and `bugs` links to `package.json`. No code or data changes.

## 0.3.0 (2026-11-16)
- 2026 bank holidays verified against the RBI holiday matrix for DL, KA, KL, MH, TN and WB.
- 2027 data from the DoPT order of 16 Jul 2026; 2027 bank states provisional.
- New holiday type `bank-closing` (1 April account closing).
