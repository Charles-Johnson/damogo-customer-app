import React from 'react'
import {
  TouchableOpacity,
  StyleSheet,
  Alert,
  ViewStyle,
  TextStyle
} from 'react-native'

import Follow from '../../assets/svgs/follow.svg'
import FollowFill from '../../assets/svgs/follow-fill.svg'
import Styles from './Styles'
import Config from './Config'
import Analytics from 'appcenter-analytics'

import ApiConn from '../services/ApiConn'

type Props = {
  store: {
    store_id: number
  }
  style: ViewStyle
  textStyle?: TextStyle
  iconStyle?: TextStyle
  onPress?: () => void
  simpleWord?: boolean
}

type State = {favorite: boolean; num_favorites: number}

const refreshState = (self: {props: Props}): State => ({
  favorite: Config.allFavorites.includes(self.props.store.store_id),
  num_favorites: (() => {
    const matchingStore = Config.allOffers.find(
      store => store.store_id === self.props.store.store_id
    )
    return matchingStore ? matchingStore.num_favorites : 0
  })()
})

export default class Favorites extends React.Component<Props, State> {
  state = refreshState(this)

  listener = () => this.setState(refreshState(this))

  componentDidMount() {
    Config.addFavoritesListener(this.listener)
  }

  componentWillUnmount() {
    Config.removeFavoritesListener(this.listener)
  }

  onFavoritesPress() {
    if (this.isFavorite()) {
      ApiConn.removeFavorite(this.props.store.store_id)
        .then(() => {
          Config.log(
            5,
            'DGFavorites onFavoritesPress: removeFavorite: SUCCESS.'
          )
        })
        .catch(error => {
          Analytics.trackEvent('ERROR: removeFavorite', {
            Error: JSON.stringify(error)
          })
          Config.log(
            1,
            'DGFavorites onFavoritesPress: removeFavorite: CATCH: error:',
            error
          )
        })
    } else {
      ApiConn.addFavorite(this.props.store.store_id)
        .then(() => {
          Config.log(5, 'DGFavorites onFavoritesPress: addFavorite: SUCCESS.')
        })
        .catch(error => {
          Analytics.trackEvent('ERROR: addFavorite', {
            Error: JSON.stringify(error)
          })
          Config.log(
            1,
            'DGFavorites onFavoritesPress: addFavorite: CATCH: error:',
            error
          )
        })
    }

    this.props.onPress && this.props.onPress()
  }

  isFavorite = () => this.state.favorite

  alertLogin() {
    // TODO i18n
    Alert.alert('Please Log In', 'Please log in for this feature')
  }
  render() {
    return (
      <TouchableOpacity
        style={[styles.wrapper, this.props.style]}
        onPress={() =>
          Config.sessionToken ? this.onFavoritesPress() : this.alertLogin()
        }
        {...this.props}>
        {this.isFavorite() ? <FollowFill /> : <Follow />}
      </TouchableOpacity>
    )
  }
}

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  icon: {
    fontFamily: Styles.fonts.awesomeRegular,
    fontSize: 22,
    color: Styles.colors.brightRed,
    marginHorizontal: 5
  },
  iconFilled: {
    fontFamily: Styles.fonts.awesomeSolid
  },
  text: {
    color: Styles.colors.brightRed,
    fontSize: 12
  }
})
