import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getHolidays, type SupportedStateCode } from '../src/index.ts';

/*
 * Official RBI 2027 NI Act holiday lists, copied on 23 Dec 2026 from
 * https://www.rbi.org.in/Scripts/HolidayMatrixDisplay.aspx (Year 2027, All Months).
 * MM-DD. The RBI omits holidays falling on Sundays.
 * KL = Kochi regional office (Thiruvananthapuram is identical in 2027).
 * The RBI can revise this list during the year (moon sighting, elections): re-check it then.
 */
const RBI_2027: Record<SupportedStateCode, string[]> = {
  MH: ['01-26', '02-19', '03-06', '03-10', '03-22', '03-26', '04-01', '04-07', '04-14', '04-15', '04-19', '05-01', '05-17', '05-20', '06-16', '09-04', '10-02', '10-09', '10-29', '10-30', '12-25'],
  DL: ['01-26', '03-10', '03-23', '03-26', '04-01', '04-19', '05-17', '05-20', '06-16', '10-02', '10-09', '10-29', '12-25'],
  KA: ['01-15', '01-26', '03-06', '03-10', '03-26', '04-01', '04-07', '04-14', '05-01', '05-17', '06-16', '09-04', '09-29', '10-02', '10-09', '10-15', '10-28', '10-30', '11-01', '11-16', '12-25'],
  TN: ['01-01', '01-15', '01-16', '01-22', '01-26', '03-10', '03-26', '04-01', '04-07', '04-14', '04-19', '05-01', '05-17', '06-15', '08-25', '09-04', '10-02', '10-08', '10-09', '10-28', '12-25'],
  KL: ['01-02', '01-26', '03-06', '03-10', '03-25', '03-26', '04-01', '04-14', '04-15', '05-01', '05-17', '08-14', '08-24', '08-28', '09-11', '09-15', '09-22', '10-02', '10-09', '10-28', '12-25'],
  WB: ['01-01', '01-12', '01-23', '01-26', '02-11', '03-10', '03-22', '03-26', '04-01', '04-14', '04-15', '04-19', '05-01', '05-17', '05-20', '06-16', '07-06', '08-25', '09-29', '10-02', '10-06', '10-07', '10-08', '10-09', '10-15', '10-28', '11-04', '12-25'],
};

for (const [state, expected] of Object.entries(RBI_2027) as [SupportedStateCode, string[]][]) {
  test(`2027 bank holidays in ${state} match the official RBI list exactly`, () => {
    const ours = [...new Set(getHolidays(2027, { state, bankOnly: true }).map((h) => h.date.slice(5)))];
    const missing = expected.filter((d) => !ours.includes(d));
    const extra = ours.filter((d) => !expected.includes(d));
    assert.deepEqual({ missing, extra }, { missing: [], extra: [] });
  });
}
