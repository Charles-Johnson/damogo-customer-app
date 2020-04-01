import {Dimensions} from 'react-native'
import {toObj} from './objectUtils'

const {width, height} = Dimensions.get('window')

// Use Iphone11 as base size which is 414 x 896.
//If styles look good in iphone 11, it will look good in other phones

const baseWidth = 414
const baseHeight = 896

const scaleWidth = width / baseWidth
const scaleHeight = height / baseHeight
const scale = Math.min(scaleWidth, scaleHeight)

type Config = {
  minSize?: number // to avoid too small fonts in smaller device
  maxSize?: number // to avoid too big fonts in larger device
  maxDiff?: number // max size difference.
  //e.g if size = 12 and maxDiff = 2, then new size can be 10 at min and 14 at max
}

export const scaledSize = (size: number, config?: Config) => {
  //@ts-ignore
  const {minSize, maxSize, maxDiff} = toObj(config)

  let sizeScaled = Math.ceil(size * scale)
  if (maxDiff && sizeScaled > size && sizeScaled - size > maxDiff) {
    return size + maxDiff
  }
  if (maxDiff && size > sizeScaled && size - sizeScaled > maxDiff) {
    return size - maxDiff
  }
  if (minSize && sizeScaled < minSize) {
    return minSize
  }
  if (maxSize && sizeScaled > maxSize) {
    return maxSize
  }
  return sizeScaled
}
