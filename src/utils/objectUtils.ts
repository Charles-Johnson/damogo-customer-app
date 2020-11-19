export const isObj = (val: any) => {
  return Object.prototype.toString.call(val) === '[object Object]'
}

/** * Returns empty object if value is not an object so that obj.key does not throw an error */
export const toObj = (val: any): object => (isObj(val) ? val : {})

/** * Returns true IFF value is object and not empty. { key : "Value" } => true */
export const hasObjData = (val: any) =>
  isObj(val) && Object.entries(val).length > 0 && val.constructor === Object
