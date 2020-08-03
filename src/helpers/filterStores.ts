import {toArray} from 'src/utils'
import {Store} from 'src/apollo/generated'

export const filterStores = (stores: Store[] | []): Store[] | [] => {
  const storeArr = toArray(stores)
  const storesWithOffers = []
  const storesWithoutOffers = []

  for (let index = 0; index < storeArr.length; index++) {
    const element: Store = storeArr[index]
    if (element.availableOfferStats && element.availableOfferStats.count > 0) {
      storesWithOffers.push(element)
    } else {
      storesWithoutOffers.push(element)
    }
  }

  const storesFiltered = [...storesWithOffers, ...storesWithoutOffers]

  return storesFiltered
}
