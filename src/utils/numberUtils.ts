export const isNumType = (num: any): boolean => {
  return typeof num === 'number' && !Number.isNaN(num)
}
export function get2D(num: number): string {
  if (String(num).length < 2) {
    return '0' + num
  }
  return num.toString()
}
export const canBeConvertedToNumber = (num: any): boolean => {
  return !Number.isNaN(Number(num))
}
export const toNumber = (strNumber: any, defaultVal = 0): number => {
  const res = canBeConvertedToNumber(strNumber) ? Number(strNumber) : defaultVal
  return res
}
