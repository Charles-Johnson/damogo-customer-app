export function compareTime(timeOld: string, timeNew: string) {
  let arrayTimeOld = timeOld.split(':')
  let arrayTimeNew = timeNew.split(':')
  if (timeOld === '') {
    return true
  }
  for (let i = 0; i < arrayTimeOld.length; i++) {
    if (parseInt(arrayTimeOld[i], 10) < parseInt(arrayTimeNew[i], 10)) {
      // Old time is lower than new, already should have notified
      // Need to update to now
      return true
    }
    if (parseInt(arrayTimeOld[i], 10) > parseInt(arrayTimeNew[i], 10)) {
      // Old time is later than new,
      // No need to update
      return false
    }
  }
  return true
}
