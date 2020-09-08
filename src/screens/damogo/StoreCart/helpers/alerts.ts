import {Alert} from 'react-native'
import Config from 'src/config/Config'

export const paymentFailureAlert = () => {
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
export const orderFailAlert = () => {
  Alert.alert(
    'Order failed',
    'Order was unsuccessful, please check the availability of ordered proudcts'
  )
}
