function rgbToHex(rgb) {
  const hex = rgb.match(
    /^rgba?[\s+]?\([\s+]?(\d+)[\s+]?,[\s+]?(\d+)[\s+]?,[\s+]?(\d+)[\s+]?/i
  )
  if (!hex) {
    return rgb
  }
  return hex.length === 4
    ? '#' +
        ('0' + parseInt(hex[1], 10).toString(16)).slice(-2) +
        ('0' + parseInt(hex[2], 10).toString(16)).slice(-2) +
        ('0' + parseInt(hex[3], 10).toString(16)).slice(-2)
    : ''
}

// function convertColorObjects(colors) {
//   const res = {}
//   Object.keys(colors).forEach(key => {
//     res[key] = rgbToHex(colors[key])
//   })
//   return res
// }

// const colors = {
//   iconActive: 'rgb(21, 185, 255)',
//   iconInactive: 'rgb(170, 170, 170)'
// }
// console.log(convertColorObjects(colors))

// console.log(rgbToHex('rgb(240, 255, 255)'))
