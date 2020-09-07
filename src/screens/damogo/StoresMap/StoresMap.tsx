import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  Dimensions,
  Platform,
  Alert,
  BackHandler,
  ActivityIndicator,
  KeyboardAvoidingView,
  FlatList
} from 'react-native'
import Svg, {G, Path, ClipPath, Rect, Text as SVGText} from 'react-native-svg'

import Geolocation from 'react-native-geolocation-service'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/components/DGText'
import FilterModal from 'src/components/FilterModal'

import ApiConn from 'src/services/ApiConn'

import {Marker, Callout, LatLng, MapEvent} from 'react-native-maps'
import ClusteredMapView, {Pin, Map} from 'react-native-maps-super-cluster'
import HomeNavHeader from 'src/components/HomeNavHeader'
import SearchIcon from 'assets/svgs/search.svg'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import FilterIcon from 'assets/svgs/filter-icon.svg'
import DGDraggableView from '../../shared/DraggableMenu/DGDraggableView'
import LocateMe from '../../shared/LocateMe'
import DraggableItem from './components/DraggableItem'
import {Region} from 'react-native-maps'
let {width, height} = Dimensions.get('window')
const ASPECT_RATIO = width / height
// const LATITUDE_DELTA = 0.0922;
const LATITUDE_DELTA = 0.2 // Higher numbers zoom out.
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO
const KOREA_INDONESIA_DELTA = 70
const KOREA_INDONESIA_LON_DELTA = KOREA_INDONESIA_DELTA * ASPECT_RATIO
// const ZOOMED_LATITUDE_DELTA = 0.001;
const ZOOMED_LATITUDE_DELTA = 0.01 // zomm level when the user clicks my location button
const ZOOMED_LONGITUDE_DELTA = ZOOMED_LATITUDE_DELTA * ASPECT_RATIO

const ITEM_WIDTH = 200

const emptyRiceBowl = (size: number = 20) => (
  <Svg width={size} height={size} viewBox="0 0 151.842 143.115">
    <G id="Group_5" data-name="Group 5" transform="translate(-546.005 -49.217)">
      <G id="Group_4" data-name="Group 4" transform="translate(-5)">
        <Path
          id="Path_1"
          data-name="Path 1"
          d="M301.009,701.985c2.052-21.836,14.709-36.445,33.312-45.965,28.845-14.761,58.234-14.553,86.653.944,21.742,11.856,33.517,30.251,31.688,56.028-.875,12.342-2.109,24.516-6.842,36.126-6.676,16.376-18.179,27.866-34.867,33.463-22.8,7.647-45.845,7.51-68.691-.076-11.718-3.89-23.534-11.777-30.018-22.338-8.566-15.085-8.856-18.569-10.191-25.939C301.246,729.769,300.968,728.485,301.009,701.985Z"
          transform="translate(250 -595.924)"
          fill="#fff"
        />
      </G>
      <G id="Group_1" data-name="Group 1" transform="translate(415 -595.924)">
        <Path
          id="Path_1-2"
          data-name="Path 1"
          d="M301.009,701.985c2.052-21.836,14.709-36.445,33.312-45.965,28.845-14.761,58.234-14.553,86.653.944,21.742,11.856,33.517,30.251,31.688,56.028-.875,12.342-2.109,24.516-6.842,36.126-6.676,16.376-18.179,27.866-34.867,33.463-22.8,7.647-45.845,7.51-68.691-.076-11.718-3.89-23.534-11.777-30.018-22.338-8.566-15.085-8.856-18.569-10.191-25.939C301.246,729.769,300.968,728.485,301.009,701.985Zm77.257,22.708c2.568-.136,6.76-.091,10.875-.626,13-1.689,25.643-4.578,35.867-13.539,8.865-7.77,9.064-17.319.724-25.538a14.391,14.391,0,0,1-4.013-5.569c-2.4-7.013-7.439-10.878-14.8-11.407a7.656,7.656,0,0,1-5.539-2.658c-7.188-7.654-17.114-8.08-24.771-.933-2.155,2.011-3.523,1.91-5.986.65-5.733-2.932-11.664-2.776-17.044.967A11.118,11.118,0,0,1,346.206,668a16.277,16.277,0,0,0-16.958,12.594,19.925,19.925,0,0,1-4.006,7.316c-4.7,6-4.756,12.132-.493,18.433a27.172,27.172,0,0,0,8.771,8C346.81,722.323,361.481,724.592,378.266,724.693Z"
          transform="translate(-170)"
          fill="#817d7d"
        />
      </G>
    </G>
  </Svg>
)

const offerNumberLabel = (numberOffers: number, fillColor: string) => (
  <Svg width="35" height="35" viewBox="0 0 47 43.678">
    <ClipPath id="clip-path">
      <Path
        id="Path_6"
        data-name="Path 6"
        d="M26.482-26H14.433c-3.327,0-7.2,1.72-8.645,3.841L.547-14.478c-1.447,2.121.077,3.841,3.4,3.841H16L19.4-6.8,29.886-22.159C31.333-24.28,29.809-26,26.482-26Z"
        transform="translate(0 26)"
        fill={fillColor}
        clip-rule="evenodd"
      />
    </ClipPath>
    <ClipPath id="clip-path-2">
      <Path
        id="Path_3"
        data-name="Path 3"
        d="M191.11,286H173.037A9.063,9.063,0,0,0,164,295.037h0V313.11a9.063,9.063,0,0,0,9.037,9.037H191.11l9.037,7.531V295.037A9.063,9.063,0,0,0,191.11,286Z"
        transform="translate(-164 -286)"
        fill={fillColor}
      />
    </ClipPath>
    <G
      id="shadow"
      transform="translate(16.567 24.098)"
      opacity="0.23"
      clipPath="url(#clip-path)">
      <Rect
        id="Rectangle_5"
        data-name="Rectangle 5"
        width="33.135"
        height="21.086"
        transform="translate(-2.259 1.506)"
      />
    </G>
    <G
      id="mark-2"
      data-name="mark"
      transform="translate(0 0)"
      clipPath="url(#clip-path-2)">
      <Rect
        id="Rectangle_4"
        data-name="Rectangle 4"
        width="39.912"
        height="49.702"
        transform="translate(-1.506 -2.259)"
        fill={fillColor}
      />
    </G>
    <SVGText
      textAnchor="middle"
      x="18"
      y="24"
      fill={Styles.colors.textWhite}
      fontSize="18"
      fontFamily={Styles.fonts.mainFontRegular}>
      {numberOffers}
    </SVGText>
  </Svg>
)

type State = {
  region: {
    latitude: number
    longitude: number
    latitudeDelta: number
    longitudeDelta: number
  }
  geolocationProcessing: boolean
  refreshing: boolean
  refreshToggle: boolean
  pins: Pin[]
  menuStores: Pin[]
  filterVisible: boolean
  focusedItem: number
  zoomLevel: number | null
}

export default class StoreMap extends React.Component<
  {
    navigation: CompositeNavigationProp<
      BottomTabNavigationProp<DamogoTabNavParamList, 'StoresMap'>,
      StackNavigationProp<MainStackParamList>
    >
  },
  State
> {
  state = {
    region:
      Config.lat && Config.lon
        ? {
            latitude: Config.lat, // center of seoul latitude
            longitude: Config.lon,
            latitudeDelta: LATITUDE_DELTA,
            longitudeDelta: LONGITUDE_DELTA
          }
        : {
            latitude: 17.002975, // Between Indonesia and Korea
            longitude: 123.392826,
            latitudeDelta: KOREA_INDONESIA_DELTA,
            longitudeDelta: KOREA_INDONESIA_LON_DELTA
          },
    pins: [],
    menuStores: [],
    refreshing: false,
    refreshToggle: false,
    searchStr: '',
    filterVisible: false,
    focusedItem: 1,
    geolocationProcessing: true,
    zoomLevel: null
  }
  referenceObject: {[id: string]: Marker | null} = {}
  locationWatcher: number | null = null
  map: Map | null = null
  granted = false
  backHandler?: {remove: () => void}
  timeOut?: number | undefined
  removeFocusListener?: () => void
  removeBlurListener = this.props.navigation.addListener('blur', () => {
    Config.log(3, 'StoreMap: willBlur.')
    if (this.locationWatcher !== null) {
      Geolocation.clearWatch(this.locationWatcher)
      Geolocation.stopObserving()
      this.locationWatcher = null
    }
    this.backHandler && this.backHandler.remove()
  })

  handleBackPress = () => {
    if (Config.filterSearch) {
      Config.filterSearch = ''
      this.refreshList()
      return true
    } else {
      this.props.navigation.goBack()
      return true
    }
  }

  /**
   * Calls Config.androidCheckOrRequest which revokes the permission request
   * and
   */
  handleRequestAndWatch() {
    Config.androidCheckOrRequest().then(() => {
      this.locationWatcher = Geolocation.watchPosition(
        position => {
          // Update the app's copies of the lat/lon.
          Config.lat = position.coords.latitude
          Config.lon = position.coords.longitude
          Config.log(
            5,
            'StoreMap: watchPosition: coords:',
            position.coords.latitude,
            position.coords.longitude
          )
          this.setState({geolocationProcessing: false})
        },
        error => {
          Config.log(1, 'StoreMap: moveToUserPosition: CATCH:', error)
          Alert.alert(error.message)
        }
      )
    })
  }

  componentDidMount() {
    Config.log(3, 'StoreMap: componentDidMount.')

    // Listen for any changes in the templates list.
    Config.addOffersUpdatedListener(this.offersUpdatedHandler) // Can't use an anonymous arrow function here, since we need the reference to remove, later.
    this.handleRequestAndWatch()
    Config.log(5, 'StoreMap: didFocus: locationWatcher:', this.locationWatcher)

    this.generatePoints()
  }

  componentWillUnmount() {
    Config.log(3, 'StoreMap: componentWillUnmount.')
    if (this.locationWatcher !== null) {
      Geolocation.clearWatch(this.locationWatcher)
    }

    this.backHandler && this.backHandler.remove()
    this.removeBlurListener()
    this.removeFocusListener && this.removeFocusListener()

    Config.removeOffersUpdatedListener(this.offersUpdatedHandler) // Should be the same function and reference as when it was added, prior.
  }

  refreshList = () => {
    Config.log(3, 'StoreMap: refreshList.')

    this.setState({refreshing: true}) // Start the spinner!

    Config.filterSearch = Config.filterSearch.trim()
    ApiConn.getStores() // Get new list of uploads from the API server!
  }

  offersUpdatedHandler = () => {
    // Have to bind here, since the function reference has to be the same when adding and removing.
    Config.log(3, 'StoreMap: offersUpdatedHandler: handler: List updated.')

    this.generatePoints()

    this.setState({refreshToggle: !this.state.refreshToggle, refreshing: false}) // Stop the spinner! Refresh page with results!
  }

  generatePoints = () => {
    Config.log(3, 'StoresMap: generatePoints.')
    const allPoints: Pin[] = Config.allOffers.map((thisItem, index) => ({
      itemIdx: index,
      id: thisItem.store_id,
      name: Config.i18nName(thisItem.store_name),
      type: thisItem.store_type,
      numOffers: thisItem.offerInfo.offer_qty,
      postalAddress: thisItem.postal_address,
      store_type: thisItem.store_type,
      location: {
        latitude: thisItem.lat,
        longitude: thisItem.lon
      }
    }))

    this.setState({pins: allPoints})
  }

  filterPressed = () => {
    Config.log(3, 'StoresMap: filterPressed.')

    this.setState({filterVisible: true})
  }

  closeFilter = () => {
    Config.log(3, 'StoresMap: closeFilter.')
    this.setState({filterVisible: false, refreshing: true})

    Config.filterSearch = Config.filterSearch.trim()
    ApiConn.getStores() // Get new list of uploads from the API server!
  }

  markerClick(pin: Pin) {
    Config.log(3, 'StoresMap: markerClick.')
    Config.log(5, 'StoresMap: markerClick: pin', pin)

    this.setState({
      focusedItem: pin.id,
      refreshToggle: !this.state.refreshToggle
    })
  }
  viewabilityConfig = {itemVisiblePercentThreshold: 75}

  moveToUserPosition() {
    const newRegion = {
      latitude: Config.lat,
      longitude: Config.lon,
      latitudeDelta: ZOOMED_LATITUDE_DELTA,
      longitudeDelta: ZOOMED_LONGITUDE_DELTA
    }
    this.map && this.map.mapview.animateToRegion(newRegion, 500)
  }

  moveToStoreWithCallout = () => {
    if (
      Config.newLat !== 0 &&
      Config.newLon !== 0 &&
      Config.newStoreId !== 0 &&
      this.map
    ) {
      this.map.getMapRef().animateToRegion(
        {
          latitude: Config.newLat,
          longitude: Config.newLon,
          latitudeDelta: ZOOMED_LATITUDE_DELTA,
          longitudeDelta: ZOOMED_LONGITUDE_DELTA
        },
        1000
      )
      setTimeout(() => {
        const markerRef = this.referenceObject[Config.newStoreId.toString()]
        markerRef && markerRef.showCallout()
        Config.newStoreId = 0 // cleaning pointer after showling callout
      }, 1200)
      Config.newLat = 0
      Config.newLon = 0
    }
  }

  renderMyLocationButton() {
    return (
      <LocateMe
        onPress={() => {
          this.state.geolocationProcessing
            ? this.handleRequestAndWatch() // in case user denied and wants to invoke request again.
            : this.moveToUserPosition() // start watching user's position when he clicks the GPS button
        }}
        loading={this.state.geolocationProcessing}
      />
    )
  }

  renderCluster = (
    cluster: {
      clusterId: string
      coordinate: LatLng
      pointCount: number
      numOffers: number
    },
    onPress?: (
      event: MapEvent<{
        action: 'marker-press'
        id: string
      }>
    ) => void
  ) => {
    return cluster.numOffers === 0 ? (
      <Marker
        identifier={`cluster-${cluster.clusterId}`}
        coordinate={cluster.coordinate}
        onPress={onPress}
        tracksViewChanges={false}>
        {emptyRiceBowl(33)}
      </Marker>
    ) : (
      <Marker
        identifier={`cluster-${cluster.clusterId}`}
        coordinate={cluster.coordinate}
        onPress={onPress}
        tracksViewChanges={false}>
        <View
          style={[
            styles.clusterContainer,
            cluster.numOffers > 999
              ? styles.clusterHuge
              : cluster.numOffers > 100
              ? styles.clusterBig
              : styles.clusterSmall
          ]}>
          <Text style={styles.clusterText}>{cluster.numOffers}</Text>
        </View>
      </Marker>
    )
  }

  renderMarker = (pin: Pin) => {
    Config.log(5, 'StoresMap: renderMarker: pin:', pin)
    let thisIcon = null
    // if (pin.numOffers > 0) availOffersPin = styles.pinMarkerWrapperEnabled;
    if (pin.numOffers === 0) {
      thisIcon = emptyRiceBowl()
    } else {
      if (pin.store_type === 'SHAR') {
        thisIcon = offerNumberLabel(pin.numOffers, '#ff3434')
      } else if (pin.store_type === 'FARM') {
        thisIcon = offerNumberLabel(pin.numOffers, '#4F8447')
      } else {
        thisIcon = offerNumberLabel(pin.numOffers, '#032e4a')
      }
    }
    let iosCallOut = null
    if (Platform.OS === 'ios') {
      iosCallOut = (
        <Callout
          style={styles.pinCallout}
          onPress={() => {
            this.props.navigation.navigate('StoreOffers', {store_id: pin.id})
          }}>
          <View>
            <DGText style={styles.pinCalloutTitle}>{pin.name}</DGText>
            {/* {(pin.postalAddress && pin.postalAddress !== "") ? <DGText style={styles.pinCalloutText}>{pin.postalAddress}</DGText> : null} */}
            <DGText style={styles.pinCalloutText}>
              {pin.numOffers} {Config.i18n('storeOffers')}
            </DGText>
          </View>
        </Callout>
      )
    }
    return (
      <Marker
        key={pin.id}
        ref={ref => {
          this.referenceObject[pin.id.toString()] = ref
        }}
        title={pin.name}
        description={pin.numOffers + ' ' + Config.i18n('storeOffers')}
        coordinate={pin.location}
        tracksViewChanges={false}
        onPress={() => this.markerClick(pin)}
        onCalloutPress={() => {
          if (Platform.OS === 'ios') {
            return
          } else {
            this.props.navigation.navigate('StoreOffers', {store_id: pin.id})
          }
        }}>
        {thisIcon}
        {iosCallOut}
      </Marker>
    )
  }
  calculateAndShowStores = (region: Region) => {
    const northEast = {
      latitude: region.latitude + region.latitudeDelta / 2,
      longitude: region.longitude + region.longitudeDelta / 2
    }
    const southWest = {
      latitude: region.latitude - region.latitudeDelta / 2,
      longitude: region.longitude - region.longitudeDelta / 2
    }

    // return
    console.log([northEast, southWest])
  }
  render() {
    return (
      <View style={Styles.common.mainContainer}>
        <HomeNavHeader
          leftBack={true}
          leftBackPressed={() => {
            this.props.navigation.navigate('HomeScreen')
          }}
          leftIcon={<SearchIcon onPress={this.refreshList} />}
          // isWhiteBg={true}
          //   onRightIconPress={this.filterPressed}
          onChangeText={(inStr: string) => {
            Config.filterSearch = inStr
            this.setState({refreshToggle: !this.state.refreshToggle})
            if (inStr === '') {
              this.refreshList()
            }
          }}
          onEndEditing={this.refreshList}
          inputValue={Config.filterSearch}
          rightIcon={
            <FilterIcon
              onPress={() => {
                this.setState({filterVisible: true})
              }}
            />
          }
        />
        {this.state.filterVisible ? (
          <FilterModal
            onClose={() => {
              this.closeFilter()
            }}
          />
        ) : null}
        <View style={[Styles.common.mainBody, styles.mainBody]}>
          <ClusteredMapView
            ref={ref => {
              this.map = ref
            }}
            provider={'google'}
            style={styles.mapWrapper}
            data={this.state.pins}
            renderMarker={this.renderMarker}
            renderCluster={this.renderCluster}
            initialRegion={this.state.region}
            showsUserLocation={true}
            onMapReady={() => {
              if (!this.removeFocusListener) {
                this.removeFocusListener = this.props.navigation.addListener(
                  'focus',
                  () => {
                    this.moveToStoreWithCallout()
                    this.backHandler = BackHandler.addEventListener(
                      'hardwareBackPress',
                      this.handleBackPress
                    )
                  }
                )
              }
              this.moveToStoreWithCallout()
            }}
            onRegionChangeComplete={(region: Region) => {
              this.setState({
                zoomLevel: Math.round(
                  Math.log(360 / region.longitudeDelta) / Math.LN2
                )
              })
              if (this.state.zoomLevel! >= 16) {
                this.calculateAndShowStores(region)
              }
            }}
            maxZoomLevel={18}
          />
        </View>
        <DGDraggableView
          showMenu={this.state.zoomLevel! >= 16}
          renderMylocation={() => this.renderMyLocationButton()}>
          <View style={{flex: 1, backgroundColor: 'red', marginHorizontal: 10}}>
            <DGText>Toko yang ditemukan</DGText>
            <FlatList
              data={this.state.menuStores}
              renderItem={item => <DraggableItem {...item} />}
            />
          </View>
        </DGDraggableView>
        {this.state.filterVisible ? (
          <FilterModal onClose={this.closeFilter} />
        ) : null}
      </View>
    )
  }
}

const styles = StyleSheet.create({
  mainBody: {
    paddingBottom: 0,
    flexGrow: 1,
    height: '100%'
  },
  mapWrapper: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center'
    // borderWidth: 1,
    // borderColor: 'green'
  },
  clusterContainer: {
    padding: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Styles.colors.markerBlue,
    backgroundColor: Styles.colors.markerBlue
  },
  clusterContainerEmpty: {
    padding: 8,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Styles.colors.backgroundWhite,
    backgroundColor: Styles.colors.midGrey2
  },
  clusterHuge: {
    width: 77,
    height: 77,
    borderRadius: 77
  },
  clusterBig: {
    width: 55,
    height: 55,
    borderRadius: 55
  },
  clusterSmall: {
    width: 44,
    height: 44,
    borderRadius: 22
  },
  clusterBigEmpty: {
    width: 34,
    height: 34,
    borderRadius: 17
  },
  clusterSmallEmpty: {
    width: 8,
    height: 8,
    borderRadius: 11
  },
  clusterText: {
    fontSize: 16,
    color: Styles.colors.textWhite,
    fontWeight: '800',
    textAlign: 'center'
  },

  flatList: {
    // marginTop: 10,
    // paddingHorizontal: 5,
    // width: '100%',
    // backgroundColor: 'yellow',
    // backgroundColor: Styles.colors.backgroundWhite,
    backgroundColor: Styles.colors.whiteOverlay
  },

  gapWrapper: {
    width: (width - ITEM_WIDTH) / 2 - 5 // The last 5 is to diregard the left margin on the first item and right margin on the last.
  },

  itemWrapper: {
    // flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'relative',
    width: ITEM_WIDTH,
    // padding: 5,
    // margin: 5,
    marginBottom: 5,
    marginHorizontal: 5,
    borderRadius: 10,
    backgroundColor: Styles.colors.backgroundWhite
    // backgroundColor: 'pink',
  },
  itemOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: 10,
    zIndex: 500,
    backgroundColor: Styles.colors.whiteOverlay
    // borderBottomRightRadius: 10,
  },
  itemDetailsWrapper: {
    // flexDirection: 'row',
    // height: '100%',
    width: '100%',
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Styles.colors.darkBlue2,
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10
  },
  itemFocused: {
    backgroundColor: Styles.colors.medBlue1
  },
  itemNameWrapper: {
    // position: 'absolute',
    // top: 0,
    // backgroundColor: Styles.colors.darkBlue1,
    // borderTopLeftRadius: 10,
    // borderTopRightRadius: 10,
    // flex: 1,
    // width: '100%',
    // height: 30,
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: 'pink',
  },
  itemNameText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 16,
    color: Styles.colors.textWhite
    // backgroundColor: 'yellow',
  },
  itemTextFocused: {
    color: Styles.colors.lightBlue1
  },
  itemInfoWrapper: {
    // position: 'absolute',
    // left: 0,
    // height: '100%',
    // width: 85,
    paddingHorizontal: 10,
    flexDirection: 'row',
    marginTop: 5
    // backgroundColor: Styles.colors.darkBlue1,
    // borderTopLeftRadius: 10,
    // borderBottomLeftRadius: 10,
  },
  itemDistance: {
    // fontFamily: Styles.fonts.mainFontBold,
    fontSize: 14,
    color: Styles.colors.midGrey2,
    // marginTop: 30,
    textAlign: 'center'
  },
  itemOfferQtyIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 10,
    color: Styles.colors.midGrey2,
    paddingTop: 3,
    marginLeft: 10,
    marginRight: 5
  },
  itemOfferQty: {
    fontSize: 14,
    color: Styles.colors.midGrey2
  },
  itemNoneWrapper: {
    marginTop: 5,
    alignItems: 'center'
  },
  itemNoneText: {
    fontSize: 18,
    color: Styles.colors.textWhite,
    textAlign: 'center'
  },
  itemPriceWrapper: {
    marginTop: 5,
    alignItems: 'flex-end'
  },
  itemPriceSale: {
    fontSize: 18,
    color: Styles.colors.textWhite
  },
  itemPriceDiscount: {
    fontSize: 12,
    color: Styles.colors.textWhite
  },
  itemPriceOriginal: {
    fontSize: 14,
    color: Styles.colors.textWhite
  },
  itemPicWrapper: {
    flex: 3,
    width: '100%',
    // height: '100%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    overflow: 'hidden' // Workaround: borderTopRightRadius and borderTopLeftRadius on Image for iOS.
  },
  itemPic: {
    flex: 1,
    width: '100%',
    // height: '100%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10
  },

  pinMarkerWrapper: {
    // backgroundColor: Styles.colors.midGrey3,
    // padding: 5,
    // height: 25,
    // width: 25,
    // borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative'
  },
  pinMarkerWrapperEnabled: {
    height: 15,
    width: 15,
    borderRadius: 10,
    backgroundColor: Styles.colors.darkBlue1,
    position: 'relative',
    zIndex: 100
  },
  pinMarkerWrapperDisabled: {
    height: 20,
    width: 20,
    borderRadius: 10,
    backgroundColor: Styles.colors.darkGrey
  },
  pinMarkerText: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 14,
    color: Styles.colors.textWhite
  },
  pinMarkerIcon: {
    width: 35,
    height: 35
  },
  pinMarkerIconText: {
    position: 'absolute',
    top: 7,
    // left: 10,
    textAlign: 'center',
    paddingRight: 7,
    color: Styles.colors.textWhite,
    fontSize: 14
  },
  pinMarkerNoOffersIcon: {
    width: 20,
    height: 19
  },
  pinMarkerClusterIcon: {
    width: 40,
    height: 38
  },
  pinCallout: {
    // width: 50,
    flex: 1,
    position: 'relative'
  },
  pinCalloutTitle: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 16
  },
  pinCalloutText: {
    fontSize: 16,
    color: Styles.colors.darkGrey
  },

  myLocationWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Styles.colors.markerBlue,
    justifyContent: 'center',
    alignItems: 'center'
  },
  myLocationIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: Styles.colors.textWhite,
    fontSize: 20
  }
})
