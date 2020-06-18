import {NativeModules, Platform} from 'react-native'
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

type PaymentType =
  | 'gopay'
  | 'alfamart'
  | 'akulaku'
  | 'danamon_online'
  | 'credit_card'
  | 'permata_va'
  | 'bni_va'
  | 'other_va'
  | 'echannel' // Mandiri Bill
  | 'cimb_clicks'
// | 'indomaret'
// | 'bca_va'
// | 'bca_klikpay'

const allPaymentTypes: PaymentType[] = [
  'gopay',
  'alfamart',
  'akulaku',
  'danamon_online',
  'credit_card',
  'permata_va',
  'bni_va',
  'other_va',
  'echannel',
  'cimb_clicks'
]

const midtransFee: {[p in PaymentType]: {flat: number; commission: number}} = {
  gopay: {flat: 0, commission: 0.02},
  alfamart: {flat: 5000, commission: 0},
  credit_card: {flat: 2000, commission: 0.029},
  permata_va: {flat: 4000, commission: 0},
  bni_va: {flat: 4000, commission: 0},
  other_va: {flat: 4000, commission: 0},
  akulaku: {flat: 0, commission: 0.017},
  echannel: {flat: 4000, commission: 0},
  danamon_online: {flat: 5000, commission: 0},
  cimb_clicks: {flat: 5000, commission: 0}
}

const damogoCommission = 0.2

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
        merchantBaseUrl:
          Platform.OS === 'android'
            ? midtransMerchantBackendUrl.replace('localhost', '10.0.2.2')
            : midtransMerchantBackendUrl
      },
      this.items,
      transactionId,
      totalAmount,
      allPaymentTypes.filter(pt => {
        const {flat, commission} = midtransFee[pt]
        return (
          damogoCommission > commission &&
          flat / (damogoCommission - commission) < totalAmount
        )
      })
    )
  }
}
