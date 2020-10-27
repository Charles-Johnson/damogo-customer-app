import Config, {StoreCartType} from 'src/config/Config'

export const removeItemsFromCart = (
  storeCart: StoreCartType,
  storeId: number
) => {
  let cartObject = Config.getCartObject()
  const storeCartObject = cartObject[storeId]

  if (storeCartObject) {
    Object.keys(storeCart).forEach((key: string) => {
      delete storeCartObject[Number(key)]
    })
    if (Object.keys(storeCartObject).length === 0) {
      delete cartObject[storeId]
    }
    Config.setCartObject(cartObject)
  }
}
