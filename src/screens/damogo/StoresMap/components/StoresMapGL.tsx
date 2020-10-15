/* eslint-disable react-native/no-inline-styles */
import React, {useEffect, useRef, useState} from 'react'
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  Platform,
  Alert,
  BackHandler,
  FlatList,
  Image
} from 'react-native'

import Geolocation from 'react-native-geolocation-service'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/components/DGText'
import FilterModal from 'src/components/FilterModal'

import ApiConn from 'src/services/ApiConn'

import BackIcon from 'assets/svgs/back.svg'
import {Marker, Callout, LatLng, MapEvent} from 'react-native-maps'
import ClusteredMapView, {Pin, Map} from 'react-native-maps-super-cluster'
import HomeNavHeader from 'src/components/HomeNavHeader'
import SearchIcon from 'assets/svgs/search.svg'
import {DamogoTabScreenProps} from 'src/navigation'
import FilterIcon from 'assets/svgs/filter-icon.svg'
import DGDraggableView from 'src/screens/shared/DraggableMenu/DGDraggableView'
import LocateMe from 'src/screens/shared/LocateMe'
import DraggableItem from './DraggableItemGL'
import {Region} from 'react-native-maps'
import {StoreMapFieldsFragment} from 'src/apollo/generated'
import {displayStoreName} from 'src/helpers'
import {emptyRiceBowl, offerNumberLabel} from './svgComponents'
import {useEffectDeep} from 'src/hooks/useEffectDeep'
let {width, height} = Dimensions.get('window')
const ASPECT_RATIO = width / height
// const LATITUDE_DELTA = 0.0922;
const LATITUDE_DELTA = 0.2 // Higher numbers zoom out.
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO
const KOREA_INDONESIA_DELTA = 70
const KOREA_INDONESIA_LON_DELTA = KOREA_INDONESIA_DELTA * ASPECT_RATIO
// const ZOOMED_LATITUDE_DELTA = 0.001;
const ZOOMED_LATITUDE_DELTA = 0.001 // zomm level when the user clicks my location button
const ZOOMED_LONGITUDE_DELTA = ZOOMED_LATITUDE_DELTA * ASPECT_RATIO
// const MAX_LATITUDE_DELTA = 0.00000001 // zomm level when the user clicks on store
// const MAX_LONGITUDE_DELTA = ZOOMED_LATITUDE_DELTA * ASPECT_RATIO

// const ITEM_WIDTH = 200
export const reg =
  Config.lat && Config.lon
    ? {
        latitude: Config.lat, // user's location
        longitude: Config.lon,
        latitudeDelta: LATITUDE_DELTA,
        longitudeDelta: LONGITUDE_DELTA
      }
    : {
        latitude: 17.002975, // Between Indonesia and Korea
        longitude: 123.392826,
        latitudeDelta: KOREA_INDONESIA_DELTA,
        longitudeDelta: KOREA_INDONESIA_LON_DELTA
      }

type Props = {
  stores: StoreMapFieldsFragment[]
  refetch: (region: Region, callback?: () => void) => void
} & DamogoTabScreenProps<'StoresMap'>

type BackHandlerType = {remove: () => void}

const StoreMap = (props: Props) => {
  const [region] = useState<Region>(reg)
  const [pins, setPins] = useState<Pin[]>([])
  const [menuStores, setMenuStores] = useState<Pin[]>([])
  const [, setRefreshing] = useState<boolean>(false)
  const [refreshToggle, setRefreshToggle] = useState<boolean>(false)
  const [filterVisible, setFilterVisible] = useState<boolean>(false)
  const [, setFocusedItem] = useState<number>(1)
  const [zoomLevel, setZoomLevel] = useState<number | null>(null)
  const [geolocationProcessing, setGeolocationProcessing] = useState<boolean>(
    true
  )

  const referenceObject: {[id: string]: Marker | null} = {}
  const locationWatcher = useRef<number | null>(null)
  const map = useRef<Map | null>(null)
  const backHandler = useRef<BackHandlerType | null>()

  let removeFocusListener: () => void
  let removeBlurListener = props.navigation.addListener('blur', () => {
    Config.log(3, 'StoreMap: willBlur.')
    if (locationWatcher.current !== null) {
      Geolocation.clearWatch(locationWatcher.current)
      Geolocation.stopObserving()
      locationWatcher.current = null
    }
    backHandler.current && backHandler.current.remove()
  })

  const handleBackPress = () => {
    if (Config.filterSearch) {
      Config.filterSearch = ''
      refreshList()
      return true
    } else {
      props.navigation.goBack()
      return true
    }
  }

  /**
   * Calls Config.androidCheckOrRequest which revokes the permission request
   * and
   */
  function handleRequestAndWatch() {
    Config.androidCheckOrRequest().then(() => {
      locationWatcher.current = Geolocation.watchPosition(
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
          setGeolocationProcessing(false)
        },
        error => {
          Config.log(1, 'StoreMap: moveToUserPosition: CATCH:', error)
          Alert.alert(error.message)
        }
      )
    })
  }

  function componentDidMount() {
    Config.log(3, 'StoreMap: componentDidMount.')

    // Listen for any changes in the templates list.
    Config.addOffersUpdatedListener(offersUpdatedHandler) // Can't use an anonymous arrow function here, since we need the reference to remove, later.
    handleRequestAndWatch()
    Config.log(
      5,
      'StoreMap: didFocus: locationWatcher.current:',
      locationWatcher.current
    )
  }

  function componentWillUnmount() {
    Config.log(3, 'StoreMap: componentWillUnmount.')
    if (locationWatcher.current !== null) {
      Geolocation.clearWatch(locationWatcher.current)
    }

    backHandler.current && backHandler.current.remove()
    removeBlurListener()
    removeFocusListener && removeFocusListener()

    Config.removeOffersUpdatedListener(offersUpdatedHandler) // Should be the same function and reference as when it was added, prior.
  }
  useEffect(() => {
    componentDidMount()
    return () => {
      componentWillUnmount()
    }
  }, [])
  useEffectDeep(() => {
    generatePoints()
  }, [props.stores])
  const refreshList = () => {
    Config.log(3, 'StoreMap: refreshList.')

    setRefreshing(true) // Start the spinner!

    Config.filterSearch = Config.filterSearch.trim()
    ApiConn.getStores() // Get new list of uploads from the API server!
  }

  const offersUpdatedHandler = () => {
    // Have to bind here, since the function reference has to be the same when adding and removing.
    Config.log(3, 'StoreMap: offersUpdatedHandler: handler: List updated.')

    generatePoints()
    setRefreshToggle(!refreshToggle)
    setRefreshing(false) // Stop the spinner! Refresh page with results!
  }

  const generatePoints = () => {
    Config.log(3, 'StoresMap: generatePoints.')
    const {stores} = props
    const allPoints: Pin[] = stores.map((thisItem, index) => ({
      itemIdx: index,
      id: thisItem.id,
      name: displayStoreName(thisItem.name),
      type: thisItem.category,
      numOffers:
        (thisItem.availableOfferStats && thisItem.availableOfferStats.count) ||
        0,
      postalAddress: thisItem.postalAddress,
      store_type: thisItem.category,
      image_path: thisItem.images.background,
      logo_path: thisItem.images.logo,
      open_days: thisItem.openDays,
      favoriteCount: thisItem.favoriteCount,
      location: thisItem.location,
      nextPickupTime:
        (thisItem.availableOfferStats &&
          thisItem.availableOfferStats.nextPickupTime) ||
        null,
      category: thisItem.category
    }))
    setPins(allPoints)
  }

  const closeFilter = () => {
    Config.log(3, 'StoresMap: closeFilter.')
    setFilterVisible(false)
    setRefreshing(true)

    Config.filterSearch = Config.filterSearch.trim()
    ApiConn.getStores() // Get new list of uploads from the API server!
  }

  function markerClick(pin: Pin) {
    Config.log(3, 'StoresMap: markerClick.')
    Config.log(5, 'StoresMap: markerClick: pin', pin)

    setFocusedItem(pin.id)
    setRefreshToggle(!refreshToggle)
  }

  function moveToUserPosition() {
    const newRegion = {
      latitude: Config.lat,
      longitude: Config.lon,
      latitudeDelta: ZOOMED_LATITUDE_DELTA,
      longitudeDelta: ZOOMED_LONGITUDE_DELTA
    }
    map.current && map.current.mapview.animateToRegion(newRegion, 500)
  }

  const moveToStoreWithCallout = () => {
    if (
      Config.newLat !== 0 &&
      Config.newLon !== 0 &&
      Config.newStoreId !== 0 &&
      map.current
    ) {
      map.current.getMapRef().animateToRegion(
        {
          latitude: Config.newLat,
          longitude: Config.newLon,
          latitudeDelta: ZOOMED_LATITUDE_DELTA,
          longitudeDelta: ZOOMED_LONGITUDE_DELTA
        },
        800
      )
      setTimeout(() => {
        const markerRef = referenceObject[Config.newStoreId.toString()]
        markerRef && markerRef.showCallout()
        Config.newStoreId = 0 // cleaning pointer after showling callout
      }, 1200)
      Config.newLat = 0
      Config.newLon = 0
    }
  }

  function renderMyLocationButton() {
    return (
      <LocateMe
        onPress={() => {
          geolocationProcessing
            ? handleRequestAndWatch() // in case user denied and wants to invoke request again.
            : moveToUserPosition() // start watching user's position when he clicks the GPS button
        }}
        loading={geolocationProcessing}
      />
    )
  }

  const renderCluster = (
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

  const renderMarker = (pin: Pin) => {
    Config.log(5, 'StoresMap: renderMarker: pin:', pin)
    let thisIcon = null
    // if (pin.numOffers > 0) availOffersPin = styles.pinMarkerWrapperEnabled;
    if (pin.numOffers === 0) {
      thisIcon = emptyRiceBowl()
    } else {
      if (pin.store_type === 'SHARER') {
        thisIcon = offerNumberLabel(pin.numOffers, '#ff3434')
      } else if (pin.store_type === 'FARM_PRODUCE') {
        thisIcon = offerNumberLabel(pin.numOffers, '#4F8447')
      } else {
        thisIcon = offerNumberLabel(pin.numOffers, '#032e4a')
      }
    }

    let logoPic = pin.logo_path
      ? {uri: Config.apiUrl + pin.logo_path}
      : Config.images.bowlIcon
    return (
      <Marker
        key={pin.id}
        ref={ref => {
          referenceObject[pin.id.toString()] = ref
        }}
        coordinate={pin.location}
        tracksViewChanges={false}
        onPress={() => markerClick(pin)}
        onCalloutPress={() => {
          if (Platform.OS === 'ios') {
            return
          } else {
            props.navigation.navigate('StoreOffers', {
              store_id: pin.id
            })
          }
        }}>
        {thisIcon}
        <Callout
          tooltip
          onPress={() => {
            props.navigation.navigate('StoreOffers', {
              store_id: pin.id
            })
          }}>
          <View
            style={{
              flexDirection: 'column',
              width: width / 2,
              height: 50,
              backgroundColor: Styles.colors.bgCreamyWhite,
              alignItems: 'center',
              justifyContent: 'space-around',
              borderRadius: 5,
              shadowOffset: {
                width: 0,
                height: 1
              },
              shadowOpacity: 0.19,
              shadowRadius: 8.3,

              borderColor: Styles.colors.greyLight4,
              borderWidth: 1,
              shadowColor: '#000'
              // elevation: 8 // doesnt work for android
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center'
              }}>
              {Platform.OS === 'ios' ? (
                <Image
                  source={logoPic}
                  defaultSource={Config.images.bowlIcon}
                  resizeMode={'contain'}
                  resizeMethod={'scale'}
                  style={{
                    height: '90%',
                    width: undefined,
                    flex: 1,
                    alignItems: 'center',
                    borderRadius: 50,
                    aspectRatio: 1,
                    margin: 10
                  }}
                />
              ) : (
                <Text
                  style={{
                    // backgroundColor: 'red',
                    // top: -10,
                    width: undefined,
                    height: '100%',
                    aspectRatio: 1,
                    textAlign: 'center',
                    justifyContent: 'center',
                    alignItems: 'center'
                    // borderRadius: 50
                    // lineHeight: 30
                  }}>
                  <Image
                    source={logoPic}
                    defaultSource={Config.images.bowlIcon}
                    resizeMode={'contain'}
                    resizeMethod={'scale'}
                    style={{
                      height: 30,
                      width: 30,
                      borderRadius: 500,
                      borderWidth: 200,
                      borderColor: 'red'
                      // backgroundColor: 'blue'
                    }}
                  />
                </Text>
              )}

              <DGText style={styles.pinCalloutTitle} numberOfLines={1}>
                {pin.name}
              </DGText>
              <DGText style={styles.pinCalloutText} numberOfLines={1}>
                ({pin.numOffers})
              </DGText>
              <BackIcon
                height={'90%'}
                style={{transform: [{rotate: '180deg'}], marginHorizontal: 10}}
              />
            </View>
          </View>
          <View
            style={{
              backgroundColor: 'transparent',
              borderColor: 'transparent',
              borderWidth: 16,
              borderLeftWidth: 8,
              borderRightWidth: 8,
              borderBottomWidth: 0,
              alignSelf: 'center',

              borderTopColor: Styles.colors.greyLight4
            }}
          />
        </Callout>
      </Marker>
    )
  }
  return (
    <View style={Styles.common.mainContainer}>
      <HomeNavHeader
        leftBack={true}
        leftBackPressed={() => {
          props.navigation.navigate('HomeScreen')
        }}
        leftIcon={<SearchIcon onPress={refreshList} />}
        onChangeText={(inStr: string) => {
          Config.filterSearch = inStr
          setRefreshToggle(!refreshToggle)
          if (inStr === '') {
            refreshList()
          }
        }}
        onEndEditing={refreshList}
        inputValue={Config.filterSearch}
        rightIcon={
          <FilterIcon
            onPress={() => {
              setFilterVisible(true)
            }}
          />
        }
      />
      {filterVisible ? (
        <FilterModal
          onClose={() => {
            closeFilter()
          }}
        />
      ) : null}
      <View style={[Styles.common.mainBody, styles.mainBody]}>
        <ClusteredMapView
          ref={(ref: Map) => {
            map.current = ref
          }}
          provider={'google'}
          style={styles.mapWrapper}
          data={pins}
          renderMarker={renderMarker}
          renderCluster={renderCluster}
          initialRegion={region}
          showsUserLocation={true}
          rotateEnabled={false}
          pitchEnabled={false}
          onMapReady={() => {
            if (!removeFocusListener) {
              removeFocusListener = props.navigation.addListener(
                'focus',
                () => {
                  moveToStoreWithCallout()
                  backHandler.current = BackHandler.addEventListener(
                    'hardwareBackPress',
                    handleBackPress
                  )
                }
              )
            }
            moveToStoreWithCallout()
          }}
          onRegionChangeComplete={(r: Region, data: Pin[]) => {
            props.refetch(r)
            // console.log(Math.log(360 / region.longitudeDelta) / Math.LN2)
            setZoomLevel(
              Math.round(Math.log(360 / region.longitudeDelta) / Math.LN2)
            ),
              setMenuStores(data)
          }}
          maxZoomLevel={19} // actually 18
        />
      </View>
      <DGDraggableView
        showMenu={menuStores.length > 0 && zoomLevel! >= 18}
        renderMylocation={() => renderMyLocationButton()}>
        <View style={{flex: 1, marginHorizontal: 15}}>
          <DGText style={{fontWeight: '400'}}>Toko yang ditemukan</DGText>
          <FlatList
            data={menuStores}
            keyExtractor={
              (item: Pin, index: number) => `${item.id}_menu_${index}` // w/o index doesnt work
            }
            //@ts-ignore
            renderItem={(item: Pin) => (
              <DraggableItem
                item={item}
                onPress={() => {
                  props.navigation.navigate('StoreOffers', {
                    //@ts-ignore
                    store_id: item.item.properties.item.store_id
                  })
                }}
              />
            )}
          />
        </View>
      </DGDraggableView>
      {filterVisible ? <FilterModal onClose={closeFilter} /> : null}
    </View>
  )
}
export default StoreMap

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
  },
  clusterContainer: {
    padding: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Styles.colors.blueMed3,
    backgroundColor: Styles.colors.blueMed3,
    opacity: 0.8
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
    color: Styles.colors.textWhiteCreamy,
    fontWeight: '800',
    textAlign: 'center'
  },

  pinCallout: {
    flex: 1,
    position: 'relative'
  },
  pinCalloutTitle: {
    flex: 4,
    fontSize: 16
  },
  pinCalloutText: {
    fontSize: 16,
    color: Styles.colors.greyDark1
  },
  myLocationWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Styles.colors.blueMed3,
    opacity: 0.8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  myLocationIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: Styles.colors.bgCreamyWhite,
    fontSize: 20
  }
})
