/** Matches live vehicles to the departures on a stop's board. */
import { cityById } from '../api/_cities'
import type { Departure } from './api'
import type { Msg } from './feed'
import { tripStartSeconds } from './time'

/**
 * A trip is identified by its trip id where the feed has one (GTFS-RT), else (HFP) by route,
 * direction, service day and start time. Both keys below must be built the same way.
 */
function tripMatchKey(
  city: string,
  tripId: string,
  route: string,
  dir: string,
  date: string,
  start: () => number,
): string {
  return tripId ? `${city}|${tripId}` : `${city}|${route}|${dir}|${date}|${start()}`
}

export const vehicleTripKey = (m: Msg): string =>
  tripMatchKey(m.city, m.tripId, m.route, m.dir, m.oday, () => tripStartSeconds(m.start, m.oday, m.tst))

/** Departures always have a trip id, but HFP vehicles never do: ignore it there. */
export const departureTripKey = (d: Departure, city: string): string =>
  tripMatchKey(city, cityById(city)?.live === 'hfp' ? '' : d.tripId, d.route, d.dir, d.date, () => d.start)
