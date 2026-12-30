import { describe, expect, it } from 'vitest'
import type { Departure } from './api'
import type { Msg } from './feed'
import { departureTripKey, vehicleTripKey } from './trip-match'

const dep = { tripId: '1010_20261229_Ke_1_1618', route: '1010', dir: '1', date: '2026-12-30', start: 58680 } as Departure
const veh = { city: 'hsl', tripId: '', route: '1010', dir: '1', oday: '2026-12-30', start: '16:18', tst: '2026-12-30T14:40:00Z' } as Msg

describe('departure ↔ vehicle matching', () => {
  it('HSL: matches by route, direction, day and start, though only the departure has a trip id', () => {
    expect(departureTripKey(dep, 'hsl')).toBe(vehicleTripKey(veh))
    expect(departureTripKey({ ...dep, dir: '2' }, 'hsl')).not.toBe(vehicleTripKey(veh))
    expect(departureTripKey({ ...dep, start: 59400 }, 'hsl')).not.toBe(vehicleTripKey(veh))
  })
  it('GTFS-RT cities: matches by trip id alone', () => {
    const v = { ...veh, city: 'tampere', tripId: 't1', start: '' } as Msg
    expect(departureTripKey({ ...dep, tripId: 't1' }, 'tampere')).toBe(vehicleTripKey(v))
    expect(departureTripKey({ ...dep, tripId: 't2' }, 'tampere')).not.toBe(vehicleTripKey(v))
  })
})
