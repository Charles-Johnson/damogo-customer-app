import {NativeModules} from 'react-native'
import {midtransClientToken, midtransMerchantBackendUrl} from '../../build.json'
const {MidtransModule} = NativeModules

export type TransactionResult =
  | 'success'
  | 'pending'
  | 'invalid'
  | 'failed'
  | 'canceled'

interface ItemDetail {
  id: string
  name: string
  price: number
  quantity: number
}

export class MidtransPaymentBuilder {
  private items: ItemDetail[] = []
  private fee: number = 0.0
  constructor() {}

  addItem = (item: ItemDetail): this => {
    this.items.push(item)

    return this
  }

  setFee = (fee: number): this => {
    this.fee = fee

    return this
  }

  getTotalAmount = (): number => {
    return this.items.reduce<number>((total, item) => {
      return total + item.price * item.quantity
    }, this.fee)
  }

  checkout = async (transactionId: string): Promise<TransactionResult> => {
    if (this.items.length === 0) {
      throw new Error('No item was added')
    }
    if (midtransClientToken === '' || midtransMerchantBackendUrl === '') {
      throw new Error(
        'Please setup your client key and merchant backend base URL first'
      )
    }

    const totalAmount = this.getTotalAmount()

    return await MidtransModule.startFlow(
      {
        clientKey: midtransClientToken,
        merchantBaseUrl: midtransMerchantBackendUrl
      },
      this.items,
      transactionId,
      totalAmount
    )
  }
}
