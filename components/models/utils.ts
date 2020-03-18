import Analytics from 'appcenter-analytics'

export class APIData {
  protected test: boolean
  constructor(test: boolean) {
    this.test = test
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
      if (this.test) {
        throw new TypeError(kind + ' ' + JSON.stringify(info))
      } else {
        Analytics.trackEvent(kind, info)
        return obj[key]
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
      if (this.test) {
        throw new TypeError('APIData type warning ' + JSON.stringify(payload))
      } else {
        Analytics.trackEvent('APIData type warning', payload)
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
  test: boolean
): T[] {
  if (Array.isArray(obj)) {
    return obj.map(element => {
      if (condition(element)) {
        return element
      } else {
        const kind = 'Array element is not the expected type. '
        if (test) {
          throw new TypeError(
            kind +
              'Element: ' +
              JSON.stringify(element) +
              '. Array: ' +
              JSON.stringify(obj)
          )
        } else {
          Analytics.trackEvent(kind, {
            element: JSON.stringify(element),
            array: JSON.stringify(obj)
          })
        }
      }
    })
  } else {
    const problem = 'Object is not an Array. Object: ' + JSON.stringify(obj)
    if (test) {
      throw new TypeError(problem)
    } else {
      Analytics.trackEvent('Not an Array type warning', {problem})
      return obj as T[]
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
