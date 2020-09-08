import React from 'react'
import {
  TouchableOpacity,
  StyleSheet,
  Alert,
  ViewStyle,
  TextStyle,
  View
} from 'react-native'

import Follow from '../../assets/svgs/follow.svg'
import FollowFill from '../../assets/svgs/follow-fill.svg'
import Analytics from 'appcenter-analytics'
import ApiConn from '../services/ApiConn'
import DGText from './DGText'
import {
  StoreMainFieldsFragment,
  StoreAllFieldsFragment
} from 'src/apollo/generated'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'

type Props = {
  store: StoreMainFieldsFragment | StoreAllFieldsFragment
  style: ViewStyle
  textStyle?: TextStyle
  iconStyle?: TextStyle
  onComplete?: () => void
  simpleWord?: boolean
}

type State = {favorite: boolean; num_favorites: number}

const refreshState = (self: {props: Props}): State => ({
  favorite: Config.allFavorites.includes(self.props.store.id),
  num_favorites: (() => {
    const matchingStore = Config.allOffers.find(
      store => store.store_id === self.props.store.id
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
      ApiConn.removeFavorite(this.props.store.id)
        .then(() => {})
        .catch(error => {
          Analytics.trackEvent('ERROR: removeFavorite', {
            Error: JSON.stringify(error)
          })
          Config.log(
            1,
            'Favourites onFavoritesPress: removeFavorite: CATCH: error:',
            error
          )
        })
    } else {
      ApiConn.addFavorite(this.props.store.id)
        .then(() => {
          Config.log(5, 'Favourites onFavoritesPress: addFavorite: SUCCESS.')
        })
        .catch(error => {
          Analytics.trackEvent('ERROR: addFavorite', {
            Error: JSON.stringify(error)
          })
          Config.log(
            1,
            'Favourites onFavoritesPress: addFavorite: CATCH: error:',
            error
          )
        })
    }
    this.props.onComplete && this.props.onComplete()
  }

  isFavorite = () => this.state.favorite

  alertLogin() {
    Alert.alert(
      Config.i18n('notLoggedInTitle'),
      Config.i18n('notLoggedInFavoritesText')
    )
  }
  render() {
    return (
      <TouchableOpacity
        onPress={() => {
          Config.sessionToken ? this.onFavoritesPress() : this.alertLogin()
        }}
        {...this.props}>
        <View style={styles.wrapper}>
          {this.props.simpleWord ? null : (
            <DGText style={styles.text}>
              {this.props.store.favoriteCount}
            </DGText>
          )}
          {this.isFavorite() ? <FollowFill /> : <Follow />}
          {this.props.simpleWord ? (
            <DGText style={[styles.text, this.props.textStyle]}>
              {this.isFavorite()
                ? Config.i18n('following')
                : Config.i18n('follow')}
            </DGText>
          ) : null}
        </View>
      </TouchableOpacity>
    )
  }
}

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    flexDirection: 'row',
    backgroundColor: Styles.colors.bgCreamyWhite,
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 3
  },
  icon: {
    fontFamily: Styles.fonts.awesomeRegular,
    fontSize: 22,
    color: Styles.colors.redOrangeBright,
    marginHorizontal: 5
  },
  iconFilled: {
    fontFamily: Styles.fonts.awesomeSolid
  },
  text: {
    color: Styles.colors.redOrangeBright,
    fontSize: 12
  }
})
