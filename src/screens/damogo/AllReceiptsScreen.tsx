import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  FlatList,
  Alert,
  BackHandler
} from 'react-native'

import Analytics from 'appcenter-analytics'

import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import HomeNavHeader from 'src/components/HomeNavHeader'
import DGText from 'src/components/DGText'

import ApiConn from 'src/services/ApiConn'
import {Receipt} from 'src/damogo-models'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {Listener} from './StoreOffers/StoreOffersScreen'
import FBCollage from 'react-native-fb-collage'

type State = {
  refreshing: boolean
  refreshToggle: boolean
}

type Props = {
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<DamogoTabNavParamList, 'AllReceipts'>,
    StackNavigationProp<MainStackParamList>
  >
}

// Display component for choosing a number.
export default class AllReceipts extends React.Component<Props, State> {
  state = {
    refreshing: false,
    refreshToggle: false
  }

  // allReceipts = [];
  allReceipts: [Receipt[]] | [] = []
  allReceiptsObject: {[receipt_code: string]: Receipt[]} = {}
  backHandler: Listener | null = null

  removeBlurListener: () => void = this.props.navigation.addListener(
    'blur',
    () => {
      this.backHandler && this.backHandler.remove()
    }
  )
  removeFocusListener: () => void = this.props.navigation.addListener(
    'focus',
    () => {
      this.backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        this.handleBackPress
      )
      this.receiptsFocused()
    }
  )
  handleBackPress = () => {
    this.props.navigation.navigate('HomeScreen')
    return true // Need this for the BackHandler to not propagate.
  }
  componentDidMount() {
    Config.log(3, 'AllReceipts: componentDidMount.')

    if (Config.sessionToken !== '') {
      // Config.addFavoritesListener(this.receiptsUpdatedHandler);  // Listen for changes in the receipts list.

      this.refreshList()
    }
  }

  componentWillUnmount() {
    Config.log(3, 'AllReceipts: componentWillUnmount.')

    this.removeFocusListener && this.removeFocusListener()

    // if (Config.sessionToken !== "") {
    //     Config.removeFavoritesListener(this.receiptsUpdatedHandler);
    // }
  }

  // receiptsUpdatedHandler = () => {
  //     Config.log(3, "AllReceipts: receiptsUpdatedHandler: handler: List updated.");

  //     // this.setState({ refreshToggleFavs: !this.state.refreshToggleFavs, });  // Simply refresh. The component will take care of the rest.
  //     // this.refreshList();  // So that the numbers update, as well.
  // }

  receiptsFocused() {
    if (Config.sessionToken === '') {
      Alert.alert(
        Config.i18n('notLoggedInReceiptsTitle'),
        Config.i18n('notLoggedInReceiptsText'),
        [
          {
            text: Config.i18n('alertCancel'),
            onPress: async () => {
              Config.log(
                5,
                'AllReceipts: componentDidMount: Not logged in, pressed Cancel!'
              )
              this.props.navigation.goBack()
            }
          },
          {
            text: Config.i18n('alertLogin'),
            onPress: async () => {
              Config.log(
                5,
                'AllReceipts: componentDidMount: Not logged in, pressed Login!'
              )

              this.props.navigation.navigate('Login')
            }
          }
        ]
      )
    } else {
      this.refreshList()
    }
  }

  refreshList() {
    Config.log(3, 'AllReceipts: refreshList.')

    this.setState({refreshing: true})

    ApiConn.getAllReceipts()
      .then(results => {
        Config.log(5, 'AllReceipts: refreshList: results:', results)
        this.allReceiptsObject = {}
        this.allReceipts = []

        results
          .filter(item => item.order_status_code !== 'C')
          .forEach(receipt => {
            if (Array.isArray(this.allReceiptsObject[receipt.receipt_code])) {
              this.allReceiptsObject[receipt.receipt_code].push(receipt)
            } else {
              this.allReceiptsObject[receipt.receipt_code] = [receipt]
            }
          })

        for (var keyReceipt in this.allReceiptsObject) {
          //@ts-ignore
          this.allReceipts!.push(this.allReceiptsObject[keyReceipt])
        }

        this.allReceipts!.sort((a, b) => {
          //@ts-ignore
          if (a[0].created_datetime > b[0].created_datetime) {
            return -1
          } else {
            return 0
          }
        })

        this.setState({
          refreshing: false,
          refreshToggle: !this.state.refreshToggle
        })
      })
      .catch(error => {
        Analytics.trackEvent('ERROR: getAllReceipts', {
          Error: JSON.stringify(error)
        })
        Config.log(1, 'AllReceipts: refreshList: CATCH: error:', error)
        this.setState({refreshing: false})
      })
  }

  renderListItem(inItem: {item: Receipt[]}) {
    const thisItem = inItem.item
    Config.log(5, 'AllReceipts: renderListItem: thisItem:', thisItem)

    return (
      <TouchableOpacity
        style={[styles.itemWrapper, Styles.common.dropShadowShallow]}
        onPress={() =>
          this.props.navigation.navigate('OfferDetail', {
            type: 'RECEIPT',
            receipt_code: thisItem[0].receipt_code
          })
        }>
        <View style={styles.itemLeftWrapper}>
          <FBCollage
            style={{flex: 1}}
            width={100}
            height={65}
            // height={scaledSize(30, {minSize: 20, maxSize: 40})}
            images={thisItem.map(({image_path}) =>
              image_path ? Config.apiUrl + image_path : Config.images.noFoodPic
            )}
          />
        </View>
        <View style={styles.itemRightWrapper}>
          <View style={styles.itemRightUpperWrapper}>
            <DGText style={styles.itemNameText}>
              {/* {thisItem.offer_qty}x {thisItem.product_name} */}
              {`${Config.i18n('receiptCode')}: ` + thisItem[0].receipt_code}
            </DGText>
          </View>
          <View style={styles.itemRightLowerWrapper}>
            <View style={styles.itemDetailsWrapper}>
              <DGText style={styles.itemSoldTimeText}>
                {thisItem[0].store.pilot
                  ? Config.i18n('reservedDate')
                  : Config.i18n('purchasedDate')}{' '}
                {thisItem[0].sold_datetime}
              </DGText>
              <DGText>{Config.i18nName(thisItem[0].store.store_name)}</DGText>
            </View>
            <View style={styles.itemPricesWrapper}>
              <View style={styles.itemPriceLeftWrapper}>
                <DGText style={styles.itemPriceSale}>
                  {thisItem[0].store.store_type === 'SHAR'
                    ? Config.i18n('free')
                    : thisItem[0].store.displayPrice(
                        Config,
                        thisItem[0].sale_price * thisItem[0].offer_qty
                      )}
                </DGText>
              </View>
              <View style={styles.itemPriceRightWrapper} />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  render() {
    Config.log(3, 'AllReceipts: render.')

    let mainBody = null
    if (
      this.state.refreshing ||
      (this.allReceipts !== null && this.allReceipts.length > 0)
    ) {
      mainBody = (
        <FlatList
          style={styles.flatList}
          data={this.allReceipts}
          renderItem={item => this.renderListItem(item)}
          keyExtractor={(item, index) => index.toString()}
          extraData={this.state.refreshToggle} // Have the FlatList watch this for refresh.
          onRefresh={() => this.refreshList()} // For pull-down refreshing.
          refreshing={this.state.refreshing}
        />
      )
    } else {
      mainBody = (
        <DGText style={styles.noitemsText}>
          {Config.i18n('allReceiptsNoItemsText')}
        </DGText>
      )
    }

    return (
      <View style={Styles.common.mainContainer}>
        <HomeNavHeader
          leftIcon={
            <DGText
              style={{
                fontFamily: Styles.fonts.awesomeSolid,
                fontSize: 25,
                color: Styles.colors.headerText,
                marginHorizontal: 5
              }}
              onPress={() => {
                this.props.navigation.navigate('HomeScreen')
              }}>
              {'\uf015'}
            </DGText>
          }
          leftIconStyle={{left: 0}}
          leftBackPressed={() => {
            this.props.navigation.navigate('HomeScreen')
          }}
          containerStyle={{paddingVertical: 10}}
          // isWhiteBg={true}
          title={Config.i18n('allReceiptsHeader')}
        />
        <View style={[Styles.common.mainBody, styles.mainBody]}>
          {mainBody}
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  mainBody: {
    paddingBottom: 0
  },
  flatList: {
    // marginTop: 10,
    // paddingHorizontal: 5,
    width: '100%'
    // backgroundColor: 'yellow',
  },
  itemWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    // width: '100%',
    // padding: 5,
    margin: 5,
    padding: 5,
    backgroundColor: Styles.colors.backgroundWhite
    // backgroundColor: 'pink',
  },
  itemLeftWrapper: {flexBasis: '25%'},
  itemPic: {},
  itemRightWrapper: {
    flex: 1,
    marginLeft: 10
    // borderWidth: 1, borderColor: 'cyan',
  },
  itemRightUpperWrapper: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
    // borderWidth: 1, borderColor: 'blue',
  },
  itemNameText: {
    fontFamily: Styles.fonts.mainFontBold,
    // fontSize: 20,
    fontSize: 16
  },
  itemRightLowerWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between'
    // backgroundColor: 'yellow',
  },
  itemDetailsWrapper: {
    flex: 1
  },
  itemPricesWrapper: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: 82
    // backgroundColor: 'pink',
  },
  itemPriceLeftWrapper: {
    // borderWidth: 1, borderColor: 'red',
  },
  itemPriceSale: {
    fontFamily: Styles.fonts.mainFontBold,
    // fontSize: 20,
    fontSize: 18,
    color: Styles.colors.textBlue
  },
  itemPriceRightWrapper: {
    // borderWidth: 1, borderColor: 'green',
  },
  itemPriceDiscount: {
    fontSize: 10
  },
  itemPriceOriginal: {
    fontSize: 14,
    lineHeight: 14,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
    // textDecorationColor: 'red',
  },
  itemSoldTimeText: {
    fontSize: 12
  },
  noitemsText: {
    width: 250,
    textAlign: 'center',
    padding: 10,
    margin: 20,
    borderWidth: 1,
    borderColor: Styles.colors.disabledGrey,
    borderRadius: 10
  }
})
