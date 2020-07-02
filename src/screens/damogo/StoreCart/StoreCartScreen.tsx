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
  const [refreshing, setRefreshing] = useState(false)
  // const navigationParams = props.route.params
  const receiptCode = useRef('')

  const {navigation, route} = props
  const {
    params: {storeAndOffers}
  } = route
  console.log('Config.profile ', Config.profile)

  const onIndoBuySuccess = async (
    receipt_code: string,
    product_ids: StoreCartType
  ) => {
    //TODO
    // Would be more efficient if we stored stores as an object mapping store_id to Store
    const store = Config.allOffers.find(
      s => storeAndOffers && s.store_id === storeAndOffers.store.store_id
    )
    const damogo_commission = store ? store.damogo_commission : 0.2
    const addedOffers =
      (storeAndOffers &&
        storeAndOffers.offers
          .filter(offer => product_ids[offer.product_id])
          .map(offer => ({
            id: String(offer.product_id),
            name: offer.product_name,
            price: offer.sale_price,
            quantity: product_ids[offer.product_id]
          }))) ||
      []
    const result: TransactionResult = await new MidtransPaymentBuilder()
      .addItems(addedOffers)
      .checkout(receipt_code, damogo_commission)
      .catch(_ => 'failed' as const)
    switch (result) {
      case 'success':
        buySuccess()
        break
      case 'canceled':
        buyCancel()
        break
      case 'failed':
      case 'invalid':
        buyFailure()
        break
      case 'pending':
        setRefreshing(false)
        reload()
        break
    }
  }
  const onIndonesianBuy = (product_ids: StoreCartType) => {
    setRefreshing(true)
    createOrders(product_ids, onIndoBuySuccess, buyFailure)
  }
  const createOrders = (
    product_ids: StoreCartType,
    thenHandler: (receipt_code: string, product_ids: StoreCartType) => void,
    catchHandler: (e: Error | string) => void
  ) => {
    if (Config.sessionToken) {
      // When you send sell_by_date to the server, it should be always in SQL format('YYYY-MM-DD hh:mm:ss')
      // Config.convertISO8601ToSQLDate does the work.
      ApiConn.createOrders(
        (Config.profile && Config.profile.user_id) || 0,
        (storeAndOffers && storeAndOffers.store.store_id) || 0,
        product_ids
      )
        .then(receipt_code => {
          receiptCode.current = receipt_code
          thenHandler(receipt_code, product_ids)
        })
        .catch(catchHandler)
    } else {
      Config.promptForLogin(() => {
        navigation.navigate('Login')
      })
      setRefreshing(false)
    }
  }
  const buySuccess = () => {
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

    Alert.alert(
      Config.i18n('alertBuyProblemTitle'),
      Config.i18n('alertBuyProblemText'),
      [
        {
          text: Config.i18n('alertOk'),
          onPress: () => {
            Config.log(5, 'OfferDetail: buyFailure: alert: OK!')
          }
        }
      ]
    )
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
  const reload = () => {
    // getOfferDetail() // Get the info again, and refresh display!

    // if (navigationParams.type === 'BROWSE') {
    // navigationParams.refreshStoreOffers() // Refresh the parent's component, as well.
    navigation.replace('OfferDetail', {
      // for displaying receipt after purchase, later on receipt will be different screen anyway
      type: 'RECEIPT',
      receipt_code: receiptCode.current
    })
    // }
  }

  const reserveButtonPressed = (storeCart: StoreCartType) => {
    console.log(storeCart)
  }
  const onKoreanBuy = (type: 0 | 1, storeCart: StoreCartType) => {
    console.log(storeCart, type)
  }
  return (
    <StoreCart
      onKoreanBuy={onKoreanBuy}
      onIndonesianBuy={onIndonesianBuy}
      refreshing={refreshing}
      reserveButtonPressed={reserveButtonPressed}
      {...props}
    />
  )
}
export default StoreCartScreen
