import React, {useState, useRef} from 'react'
import StoreCart from './components/StoreCart'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'
import Analytics from 'appcenter-analytics'
import Config, {StoreCartType} from 'src/config/Config'
import ApiConn from 'src/services/ApiConn'
import {Alert} from 'react-native'
import {
  TransactionResult,
  MidtransPaymentBuilder
} from 'src/services/MidtransPayment'
import StoreMethods from 'src/helpers/StoreMethods'
import {
  StoreAllFieldsFragment,
  useOrderFromStoreMutation,
  OrderInput,
  Kind
} from 'src/apollo/generated'
import {
  removeItemsFromCart,
  orderFailAlert,
  paymentFailureAlert
} from './helpers'

// import storeFragment from 'src/screens/damogo/StoreOffers/apollo/StoreAll.fragment.graphql'

const ADMIN_FEE = 5000
export type StoreCartNavigation = StackNavigationProp<
  MainStackParamList,
  'StoreCartScreen'
>
export type StoreCartRoute = RouteProp<MainStackParamList, 'StoreCartScreen'>

type Props = {
  navigation: StoreCartNavigation
  route: StoreCartRoute
}
const StoreCartScreen = (props: Props) => {
  const {navigation, route} = props
  const {
    params: {store, refreshStoreOffers}
  } = route

  const [refreshing, setRefreshing] = useState(false)
  const [orderFromStore] = useOrderFromStoreMutation({
    // update(cache, {data}) {
    //   console.log('cache', cache)
    //   console.log('data', data)
    //   console.log('storeFragment', storeFragment)
    //   if (
    //     data &&
    //     data.orderFromStore.receipt &&
    //     data.orderFromStore.receipt.store
    //   ) {
    //     const {store: storeUpdated} = data.orderFromStore.receipt
    //     cache.modify({
    //       id: cache.identify(storeUpdated),
    //       fields: {
    //         name(cachedName) {
    //           console.log('cachedName', cachedName)
    //           cachedName.latin = 'EXAMPLE CHANGED'
    //           return cachedName
    //         },
    //         availableOffers(offerAv) {
    //           console.log('offerAv', offerAv)
    //           offerAv = []
    //           return offerAv
    //         },
    //         availableOfferStats(cachedStats) {
    //           console.log('cachedStats', cachedStats)
    //           cachedStats = {}
    //           return cachedStats
    //         }
    //       }
    //     })
    //   }
    // }
  })
  const receiptCode = useRef('')

  const storeMethods = new StoreMethods(store)
  const getOffersInCart = (storeCart: StoreCartType) =>
    store.availableOffers.filter(offer => storeCart[offer.productId]) || []

  const onKoreanBuy = (inType: 0 | 1, storeCart: StoreCartType) => {
    setRefreshing(true)
    Analytics.trackEvent('Buy button', {
      type:
        inType === 0
          ? 'Korean FirstData'
          : inType === 1
          ? 'Foreign FirstData'
          : 'TBD'
    })

    createOrders(
      storeCart,
      receipt_code => {
        Config.log(
          3,
          'OfferDetail: onKoreanBuy: createOrder: SUCCESS: result:',
          receipt_code
        )
        const offersInCart = getOffersInCart(storeCart)
        let total_price = offersInCart.reduce(
          (sum, item) => sum + storeCart[item.productId] * item.price.sale,
          0
        )
        if (store.category === 'FARM_PRODUCE') {
          total_price += ADMIN_FEE
        }
        // For debug purposes, we're incuding the ability to enter a fake payment and continue.
        if (Config.PAYMENT_MODE === 'SKIP') {
          const payObj = {
            MOID: receipt_code,
            PayMethod: 'SKIP',
            Amt: total_price,
            TID: '12345abcde',
            AuthDate: Config.formatISODate(),
            AuthCode: '12345abcde',
            ResultCode: '200',
            ResultMsg: 'SUCCESS'
          }

          ApiConn.createPayment(
            payObj.MOID,
            payObj.PayMethod as 'SKIP',
            payObj.Amt,
            payObj.TID as '12345abcde',
            payObj.AuthDate,
            payObj.AuthCode as '12345abcde',
            payObj.ResultCode + ': ' + payObj.ResultMsg,
            JSON.stringify(payObj)
          )
            .then(result => {
              Config.log(
                5,
                'OfferDetail: onKoreanBuy: createPayment: SUCCESS: result:',
                result
              )
              buySuccess(storeCart)
            })
            .catch(error => {
              paymentFailureAlert()
              setRefreshing(false)
              Analytics.trackEvent('ERROR', {
                'onKoreanBuy: createPayment': JSON.stringify(error)
              })
              Config.log(
                5,
                'OfferDetail: onKoreanBuy: createPayment: CATCH: error:',
                error,
                typeof error
              )
            })
        } else {
          const newOrder = {
            offer_qty: 0,
            product_name: '',
            product_id: 0,
            offersInCart: offersInCart,
            total_price,
            receipt_code,
            cust_name: Config.profile && Config.profile.name,
            cust_phone: Config.profile && Config.profile.phone,
            cust_email: Config.profile && Config.profile.email,
            store_name: storeMethods.displayName() || '',
            store_id: store.id || 0
          }

          navigation.navigate('DGFirstData', {
            order: newOrder,
            type: inType,
            success: () => buySuccess(storeCart),
            failure: buyFailure
          })
        }
      },
      error => {
        refreshOffersAndUpdateNavParam()
        Config.log(
          1,
          'OfferDetail: onKoreanBuy: createOrder: CATCH: error:',
          error,
          typeof error
        )
        Analytics.trackEvent('ERROR', {
          'onKoreanBuy: createOrder': JSON.stringify(error)
        })

        setRefreshing(false)

        try {
          const errObj = JSON.parse(error as string)

          if (errObj.message === 'INSUFFICENT_ITEMS') {
            Alert.alert(
              Config.i18n('alertOrderErrorTitle'),
              Config.i18n('alertInsufficientItemsText')
            )
          } else {
            Config.log(
              5,
              'OfferDetail: onKoreanBuy: createOrder: CATCH: Unknown error.'
            )
            orderFailAlert()
          }
        } catch (err) {
          orderFailAlert()
          Config.log(
            5,
            'OfferDetail: onKoreanBuy: createOrder: CATCH: error is NOT valid JSON.'
          )
        }
      }
    )
  }
  /** This is called regardless of Dev or Prod. SKIP is for payment only, since we dont have payment,
   * this will be for orders with price 0 or pilot stores.
   * For determining between dev and prod we have different DB*/
  const onReserveSuccess = (receipt_code: string, storeCart: StoreCartType) => {
    removeItemsFromCart(storeCart, store.id)
    setRefreshing(false)

    refreshStoreOffers() // Refresh the parent's component, as well.
    navigation.replace('OfferDetail', {
      // for displaying receipt after purchase, later on receipt will be different screen anyway
      type: 'RECEIPT',
      receipt_code,
      previos_route: 'StoreCartScreen'
    })
  }
  const reserveButtonPressed = (storeCart: StoreCartType) => {
    setRefreshing(true)
    Alert.alert(
      Config.i18n('reserveConfirmationTitle'),
      Config.i18n('reserveConfirmation'),
      [
        {
          text: Config.i18n('alertCancel'),
          onPress: () => {
            setRefreshing(false)
          }
        },
        {
          text: Config.i18n('alertOk'),
          onPress: async () => {
            Analytics.trackEvent('Reserve item', {
              store: storeMethods.displayName() || ''
            })
            createOrders(storeCart, onReserveSuccess, (error: any) => {
              refreshOffersAndUpdateNavParam()
              Config.log(
                1,
                'OfferDetail: reserveButtonPressed: createOrder: CATCH: error:',
                error,
                typeof error
              )
              Analytics.trackEvent('ERROR', {
                'reserveButtonPressed: createOrder': JSON.stringify(error)
              })

              setRefreshing(false)

              try {
                const errObj = JSON.parse(error as string)

                if (errObj.message === 'INSUFFICENT_ITEMS') {
                  Alert.alert(
                    Config.i18n('alertOrderErrorTitle'),
                    Config.i18n('alertInsufficientItemsText')
                  )
                } else {
                  orderFailAlert()
                  Config.log(
                    5,
                    'OfferDetail: reserveButtonPressed: createOrder: CATCH: Unknown error.'
                  )
                }
              } catch (err) {
                orderFailAlert()
                Config.log(
                  5,
                  'OfferDetail: reserveButtonPressed: createOrder: CATCH: error is NOT valid JSON.'
                )
              }
            })
          }
        }
      ]
    )
  }
  const onIndoBuySuccess = async (
    receipt_code: string,
    storeCart: StoreCartType
  ) => {
    const damogo_commission = 0.2

    let cartOffersArray = getOffersInCart(storeCart).map(offer => ({
      id: String(offer.productId),
      name: offer.name || '',
      price: offer.price.sale,
      quantity: storeCart[offer.productId]
    }))
    if (store.category === 'FARM_PRODUCE') {
      cartOffersArray.push({
        id: 'admin_fee',
        name: 'Admin Fee',
        price: ADMIN_FEE,
        quantity: 1
      })
    }
    const result: TransactionResult = await new MidtransPaymentBuilder()
      .addItems(cartOffersArray)
      .checkout(receipt_code, damogo_commission)
      .catch(_ => 'failed' as const)
    switch (result) {
      case 'success':
        buySuccess(storeCart)
        break
      case 'canceled':
        buyCancel()
        break
      case 'failed':
      case 'invalid':
        buyFailure()
        paymentFailureAlert()
        break
      case 'pending':
        setRefreshing(false)
        reload()
        break
    }
  }
  const onIndonesianBuy = (storeCart: StoreCartType) => {
    setRefreshing(true)
    createOrders(storeCart, onIndoBuySuccess, () => {
      buyFailure()
      orderFailAlert()
    })
  }
  const createOrders = (
    storeCart: StoreCartType,
    thenHandler: (receipt_code: string, storeCart: StoreCartType) => void,
    catchHandler: (e: Error | string) => void
  ) => {
    const orderDetails: OrderInput[] = Object.keys(storeCart).map(key => ({
      productId: Number(key),
      unitCount: storeCart[Number(key)]
    }))
    if (Config.sessionToken && Config.profile) {
      const input = {
        storeId: store.id,
        orderDetails,
        user: {
          id: Config.profile.user_id,
          sessionToken: Config.sessionToken,
          kind: Kind.Customer
        }
      }
      orderFromStore({
        variables: {
          input
        }
      })
        .then(({data}) => {
          if (data) {
            const {
              orderFromStore: {receipt, otherError}
            } = data
            if (receipt) {
              receiptCode.current = receipt.code
              thenHandler(receipt.code, storeCart)
            } else if (otherError) {
              catchHandler(otherError)
            } else {
              catchHandler({
                message: 'Please check amount of ordered products',
                name: 'Error'
              })
            }
          }
        })
        .catch(err => {
          console.log('catched err', err)
          catchHandler(err)
        })
    } else {
      Config.promptForLogin(() => {
        navigation.navigate('Login')
      })
      setRefreshing(false)
    }
  }

  const buySuccess = (storeCart: StoreCartType) => {
    removeItemsFromCart(storeCart, store.id)
    Config.log(3, 'OfferDetail: buySuccess.')
    Analytics.trackEvent('Buy Success')
    checkFullPaymentAndReload().catch(error => {
      Analytics.trackEvent('ERROR', {
        'buySuccess: orderPaid': JSON.stringify(error)
      })
      Config.log(
        1,
        'OfferDetail: buySuccess: orderPaid: CATCH: error:',
        error,
        typeof error
      )

      buyFailure() // If not fully paid on the one payment transaction, cancel the whole order.
    })
  }

  const buyCancel = () => {
    Config.log(3, 'OfferDetail: buyCancel.')
    Analytics.trackEvent('Buy Cancel')

    ApiConn.orderCancel(receiptCode.current)
      .then(() => {
        Config.log(5, 'OfferDetail: buyCancel: orderCancel.')

        setRefreshing(false)
      })
      .catch(error => {
        Config.log(
          1,
          'OfferDetail: buyCancel: orderCancel: CATCH: error:',
          error
        )
        Analytics.trackEvent('ERROR', {
          'buyCancel: orderCancel': JSON.stringify(error)
        })

        setRefreshing(false)
      })
  }

  const buyFailure = () => {
    Config.log(3, 'OfferDetail: buyFailure.')
    Analytics.trackEvent('Buy Failure')
    refreshOffersAndUpdateNavParam()

    ApiConn.orderCancel(receiptCode.current)
      .then(() => {
        Config.log(5, 'OfferDetail: buyFailure: orderCancel.')

        setRefreshing(false)
      })
      .catch(error => {
        Config.log(
          1,
          'OfferDetail: buyFailure: orderCancel: CATCH: error:',
          error
        )
        Analytics.trackEvent('ERROR', {
          'buyFailure: orderCancel': JSON.stringify(error)
        })

        setRefreshing(false)
      })
  }
  const checkFullPaymentAndReload = () => {
    return ApiConn.checkFullPayment(receiptCode.current).then(result => {
      Config.log(
        3,
        'OfferDetail: buySuccess: orderPaid: SUCCESS: result:',
        result
      )
      setRefreshing(false)
      reload()
    })
  }
  const onFreeItemsBuy = (storeCart: StoreCartType) => {
    setRefreshing(true)
    createOrders(
      storeCart,
      () => buySuccess(storeCart),
      () => {
        buyFailure()
        orderFailAlert()
      }
    )
  }
  const refreshOffersAndUpdateNavParam = () => {
    refreshStoreOffers((item: StoreAllFieldsFragment) => {
      navigation.setParams({store: item})
    })
  }
  const reload = () => {
    refreshStoreOffers() // Refresh the parent's component, as well.
    navigation.replace('OfferDetail', {
      // for displaying receipt after purchase, later on receipt will be different screen anyway
      type: 'RECEIPT',
      receipt_code: receiptCode.current,
      previos_route: 'StoreCartScreen'
    })
  }

  return (
    <StoreCart
      onKoreanBuy={onKoreanBuy}
      onIndonesianBuy={onIndonesianBuy}
      refreshing={refreshing}
      reserveButtonPressed={reserveButtonPressed}
      onFreeItemsBuy={onFreeItemsBuy}
      {...props}
    />
  )
}
export default StoreCartScreen
