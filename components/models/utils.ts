export type TrackEvent = (
  eventName: string,
  properties?:
    | {
        [name: string]: string
      }
    | undefined
) => Promise<void>

export class APIData {
  protected trackEvent?: TrackEvent
  constructor(trackEvent?: TrackEvent) {
    this.trackEvent = trackEvent
  }
  typeCheck<T>(
    obj: {[s: string]: any},
    key: string,
    condition: (value: any) => boolean
  ): T {
    if (condition(obj[key])) {
      return obj[key]
    } else {
      const kind = 'APIData type warning'
      const className = this.constructor.name
      const value = JSON.stringify(obj[key])
      const instance = JSON.stringify(obj)
      const info = {className, key, value, instance}
      if (this.trackEvent) {
        this.trackEvent(kind, info)
        return obj[key]
      } else {
        throw new TypeError(kind + ' ' + JSON.stringify(info))
      }
    }
  }
  typeCheckTimeOfDay(
    obj: {[s: string]: any},
    key: string,
    s: string
  ): TimeOfDay {
    const [rawHour, rawMinute] = s.split(':')
    const hour = parseInt(rawHour, 10)
    const minute = parseInt(rawMinute || '0', 10)
    if (
      isNaN(hour) ||
      hour < 0 ||
      hour > 24 ||
      (hour === 24 && minute) ||
      isNaN(minute) ||
      minute % 5 ||
      minute < 0 ||
      minute > 55
    ) {
      const instance = JSON.stringify(obj)
      const className = this.constructor.name
      const value = obj[key]
      const payload = {className, key, value, instance}
      if (this.trackEvent) {
        this.trackEvent('APIData type warning', payload)
      } else {
        throw new TypeError('APIData type warning ' + JSON.stringify(payload))
      }
    }
    return {hour, minute} as TimeOfDay
  }
  typeCheckNullableString(obj: {[s: string]: any}, key: string) {
    return this.typeCheck<string | null>(
      obj,
      key,
      ns => typeof ns === 'string' || ns === null
    )
  }
  typeCheckString(obj: {[s: string]: any}, key: string) {
    return this.typeCheck<string>(obj, key, s => typeof s === 'string')
  }
  typeCheckNumber(obj: {[s: string]: any}, key: string) {
    return this.typeCheck<number>(obj, key, n => typeof n === 'number')
  }
}

export function arrayCheck<T>(
  obj: {[s: string]: any},
  condition: (element: any) => boolean,
  trackEvent?: TrackEvent
): T[] {
  if (Array.isArray(obj)) {
    return obj.map(element => {
      if (condition(element)) {
        return element
      } else {
        const kind = 'Array element is not the expected type. '
        if (trackEvent) {
          trackEvent(kind, {
            element: JSON.stringify(element),
            array: JSON.stringify(obj)
          })
        } else {
          throw new TypeError(
            kind +
              'Element: ' +
              JSON.stringify(element) +
              '. Array: ' +
              JSON.stringify(obj)
          )
        }
      }
    })
  } else {
    const problem = 'Object is not an Array. Object: ' + JSON.stringify(obj)
    if (trackEvent) {
      trackEvent('Not an Array type warning', {problem})
      return obj as T[]
    } else {
      throw new TypeError(problem)
    }
  }
}

export type PositiveInteger = number & {__positive_integer: void}
export type ZeroToSix = 0 | 1 | 2 | 3 | 4 | 5 | 6
type HourOfTheDay =
  | ZeroToSix
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20
  | 21
  | 22
  | 23
type MinuteOfTheHour = 0 | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55
export type TimeOfDay =
  | {hour: HourOfTheDay; minute: MinuteOfTheHour}
  | {hour: 24; minute: 0}

const earthRadius = 6371
const rad = Math.PI / 180

const haverSin = (theta: number) => {
  var s = Math.sin(theta / 2)
  return s * s
}

const haverSinDistPartial = (
  haverSinDLon: number,
  cosLat1: number,
  lat1: number,
  lat2: number
) => {
  return (
    cosLat1 * Math.cos(lat2 * rad) * haverSinDLon +
    haverSin((lat1 - lat2) * rad)
  )
}

const haverSinDist = (
  lon1: number,
  lat1: number,
  lon2: number,
  lat2: number,
  cosLat1: number
) => {
  var haverSinDLon = haverSin((lon1 - lon2) * rad)
  return haverSinDistPartial(haverSinDLon, cosLat1, lat1, lat2)
}

export const distance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  var h = haverSinDist(lon1, lat1, lon2, lat2, Math.cos(lat1 * rad))
  return 2 * earthRadius * Math.asin(Math.sqrt(h))
}
