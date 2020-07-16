import {
  midtransClientTokenProduction,
  midtransClientTokenSandbox
} from '../../env.json'
import Midtrans from 'react-native-midtrans'
import Config from 'src/config/Config'
import {envConfig} from 'src/components/envConfig'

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

export class MidtransPaymentBuilder {
  private items: ItemDetail[] = []
  constructor() {}

  addItem = (item: ItemDetail): this => {
    this.items.push(item)

    return this
  }
  addItems = (itemsArr: ItemDetail[]): this => {
    this.items = this.items.concat(itemsArr)

    return this
  }

  getTotalAmount = (): number => {
    return this.items.reduce<number>((total, item) => {
      return total + item.price * item.quantity
    }, 0)
  }

  checkout = async (
    receipt_code: string,
    damogoCommission: number
  ): Promise<TransactionResult> => {
    if (this.items.length === 0) {
      throw new Error('No item was added')
    }
    const clientKey = envConfig.midtransSandbox
      ? midtransClientTokenSandbox
      : midtransClientTokenProduction
    if (!clientKey) {
      throw new Error('Please setup your client key first')
    }

    const totalAmount = this.getTotalAmount()

    const viablePaymentMethods = allPaymentTypes.filter(pt => {
      const {flat, commission} = midtransFee[pt]
      return (
        damogoCommission > commission &&
        flat / (damogoCommission - commission) < totalAmount
      )
    })

    return await Midtrans.startFlow(
      {
        clientKey,
        merchantBaseUrl: Config.apiUrl + 'midtrans/'
      },
      this.items,
      receipt_code,
      totalAmount,
      viablePaymentMethods,
      Config.profile
    )
  }
}
