export const includesStr = (str, searchWord) => {
    const word = String(str).toLowerCase() // String() is to avoid errors when str is undefined | null
    const filter = String(searchWord).toLocaleLowerCase()
    return word.includes(filter)
}
