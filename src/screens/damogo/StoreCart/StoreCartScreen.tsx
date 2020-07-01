import React, {useState} from 'react'
import StoreCart from './components/StoreCart'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'
import {Offer} from 'src/damogo-models'
import {trackEvent} from 'appcenter-analytics'
import Config from 'src/config/Config'
import ApiConn from 'src/services/ApiConn'
import {Alert} from 'react-native'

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
  const {navigation, route} = props
  const {
    params: {storeAndOffers}
  } = route
  console.log('Config.profile ', Config.profile)
  const onBuy = (
    // inType: 0 | 1,
    // offer: Offer,
    // setRefreshing: (refreshing: boolean) => void,
    // setReceiptCode: (receipt_code: string) => void,
    product_ids: object
  ) => {
    console.log('product_ids ', product_ids)
    // trackEvent('Buy button', {
    //   type:
    //     inType === 0
    //       ? 'Korean FirstData'
    //       : inType === 1
    //       ? 'Foreign FirstData'
    //       : 'TBD'
    // })
    if (Config.sessionToken !== '') {
      // Config.log(
      //   3,
      //   'StoreCartScreen: buyButtonPressed: this.offer.sell_by_date:',
      //   offer.sell_by_date
      // )
      setRefreshing(true)

      // const total_price = offer_qty * offer.sale_price

      // When you send sell_by_date to the server, it should be always in SQL format('YYYY-MM-DD hh:mm:ss')
      // Config.convertISO8601ToSQLDate does the work.
      ApiConn.createOrders(
        (Config.profile && Config.profile.user_id) || 0,
        (storeAndOffers && storeAndOffers.store.store_id) || 0,
        product_ids
      )
        .then(result => {
          if (storeAndOffers) {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const {[storeAndOffers.store.store_id]: thisStore, ...rest} =
              Config.getCartObject() || {}
            Config.setCartObject(rest, () => setRefreshing(false))
          } else {
            setRefreshing(false)
          }

          Config.log(
            3,
            'StoreCartScreen: buyButtonPressed: createOrder: SUCCESS: result:',
            result
          )

          // setReceiptCode(result)

          // For debug purposes, we're incuding the ability to enter a fake payment and continue.
          if (Config.PAYMENT_MODE === 'SKIP') {
            // const payObj = {
            //   MOID: result,
            //   PayMethod: 'SKIP',
            //   Amt: total_price,
            //   TID: '12345abcde',
            //   AuthDate: Config.formatISODate(),
            //   AuthCode: '12345abcde',
            //   ResultCode: '200',
            //   ResultMsg: 'SUCCESS'
            // }
            // ApiConn.createPayment(
            //   payObj.MOID,
            //   payObj.PayMethod as 'SKIP',
            //   payObj.Amt,
            //   payObj.TID as '12345abcde',
            //   payObj.AuthDate,
            //   payObj.AuthCode as '12345abcde',
            //   payObj.ResultCode + ': ' + payObj.ResultMsg,
            //   JSON.stringify(payObj)
            // )
            //   .then(paymentResult => {
            //     Config.log(
            //       5,
            //       'StoreCartScreen: buyButtonPressed: createPayment: SUCCESS: result:',
            //       paymentResult
            //     )
            //     buySuccess(
            //       result,
            //       setRefreshing,
            //       navigation,
            //       getOfferDetail,
            //       route
            //     )
            //   })
            //   .catch(error => {
            //     trackEvent('ERROR', {
            //       'buyButtonPressed: createPayment': JSON.stringify(error)
            //     })
            //     Config.log(
            //       1,
            //       'StoreCartScreen: buyButtonPressed: createPayment: CATCH: error:',
            //       error,
            //       typeof error
            //     )
            //   })
          } else {
            // const newOrder = {
            //   offer_qty: offer_qty,
            //   product_name: offer.product_name,
            //   total_price: total_price,
            //   receipt_code: result,
            //   cust_name: Config.profile && Config.profile.name,
            //   cust_phone: Config.profile && Config.profile.phone,
            //   cust_email: Config.profile && Config.profile.email,
            //   store_name: storeAndOffers && storeAndOffers.store.store_name,
            //   store_id: storeAndOffers && storeAndOffers.store.store_id,
            //   product_id: storeAndOffers && storeAndOffers.product_id
            // }
            // navigation.navigate('DGFirstData', {
            //   order: newOrder,
            //   type: inType,
            //   success: () =>
            //     buySuccess(
            //       result,
            //       setRefreshing,
            //       navigation,
            //       getOfferDetail,
            //       route
            //     ),
            //   failure: () => buyFailure(result, setRefreshing),
            //   goBack: () => {
            //     navigation.goBack()
            //     setRefreshing(false)
            //   }
            // })
          }
        })
        .catch(error => {
          Config.log(
            1,
            'StoreCartScreen: buyButtonPressed: createOrder: CATCH: error:',
            error,
            typeof error
          )
          trackEvent('ERROR', {
            'buyButtonPressed: createOrder': JSON.stringify(error)
          })

          setRefreshing(false)

          try {
            const errObj = JSON.parse(error)

            if (errObj.message === 'INSUFFICENT_ITEMS') {
              Alert.alert(
                Config.i18n('alertOrderErrorTitle'),
                Config.i18n('alertInsufficientItemsText')
              )
            } else {
              Config.log(
                5,
                'StoreCartScreen: buyButtonPressed: createOrder: CATCH: Unknown error.'
              )
            }
          } catch (err) {
            Config.log(
              5,
              'StoreCartScreen: buyButtonPressed: createOrder: CATCH: error is NOT valid JSON.'
            )
          }
        })
      //             }
      //         },
      //     ]
      // );
    } else {
      Config.promptForLogin(() => navigation.navigate('Login'))
    }
  }
  return <StoreCart {...props} onBuy={onBuy} refreshing={refreshing} />
}
export default StoreCartScreen
