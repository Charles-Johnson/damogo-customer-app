import React from 'react'
import {
  TouchableOpacity,
  StyleSheet,
  Alert,
  ViewStyle,
  TextStyle,
  View
} from 'react-native'

import Follow from 'src/components/svg/Follow'
import FollowFill from 'src/components/svg/FollowFill'
import Styles from '../config/Styles'
import Config from '../config/Config'
import Analytics from 'appcenter-analytics'
import {Store} from 'src/apollo/generated'
import ApiConn from '../services/ApiConn'
import DGText from './DGText'

type StoreFavs = {
  id: Store['id']
  favoriteCount: Store['favoriteCount']
}
type Props = {
  store: StoreFavs
  style: ViewStyle
  textStyle?: TextStyle
  iconStyle?: TextStyle
  onDraggableItem?: boolean
  onComplete?: () => void
  simpleWord?: boolean
  fill?: string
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
        {this.props.onDraggableItem ? (
          <View style={styles.wrapperDraggable}>
            {this.isFavorite() ? (
              <FollowFill height={35} width={35} fill={this.props.fill} />
            ) : (
              <Follow height={35} width={35} fill={this.props.fill} />
            )}
            <DGText style={styles.textDraggable}>
              {this.props.store.favoriteCount}
            </DGText>
          </View>
        ) : (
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
        )}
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
  wrapperDraggable: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    flexDirection: 'row'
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
  },
  textDraggable: {
    color: Styles.colors.textWhiteCreamy,
    fontSize: 18
  }
})
