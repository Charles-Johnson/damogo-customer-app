export const includesStr = (str: string, searchWord: string): boolean => {
  const word = String(str).toLowerCase() // String() is to avoid errors when str is undefined | null
  const filter = String(searchWord).toLocaleLowerCase()
  return word.includes(filter)
}
export const removeSpaces = (str: string): string => {
  return String(str).replace(/\s/g, '')
}
