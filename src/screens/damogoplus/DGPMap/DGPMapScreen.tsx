import React from 'react'
import {
  View,
  StyleSheet,
  Dimensions,
  Alert,
  BackHandler,
  TouchableOpacity
} from 'react-native'
import DGText from 'src/components/DGText'
import HomeNavHeader from 'src/components/HomeNavHeader'
// import Config from 'src/config/Config'
import BackIcon from 'assets/svgs/back.svg'
import LocateMe from 'assets/svgs/locate-me.svg'
import CurrentLocation from 'assets/svgs/current-location.svg'
import SearchIcon from 'assets/svgs/dgp-search.svg'

import DGTextInput from 'src/components/DGTextInput'
import DGButton from 'src/components/DGButton'
import Config from 'src/config/Config'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import Styles from 'src/config/Styles'

import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoPlusTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import MapView, {PROVIDER_GOOGLE, MapType} from 'react-native-maps'
import MapPin from 'assets/svgs/map-pin.svg'
import MapPinEllipse from 'assets/svgs/map-pin-ellipse.svg'

import Geolocation from 'react-native-geolocation-service'

const {height, width} = Dimensions.get('window')
const ASPECT_RATIO = width / height
// const LATITUDE_DELTA = 0.0922;
// const LATITUDE_DELTA = 0.2 // Higher numbers zoom out.
const LATITUDE_DELTA = 0.01 // Higher numbers zoom out.
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO
const KOREA_INDONESIA_DELTA = 70
const KOREA_INDONESIA_LON_DELTA = KOREA_INDONESIA_DELTA * ASPECT_RATIO
// const ZOOMED_LATITUDE_DELTA = 0.001;
const ZOOMED_LATITUDE_DELTA = 0.01 // zomm level when the user clicks my location button
const ZOOMED_LONGITUDE_DELTA = ZOOMED_LATITUDE_DELTA * ASPECT_RATIO

const INACCURACY_ZOOM_001 = 0.00021
const INACCURACY_ZOOM_02 = 0.0042

// PHILIPS서비스센터 용산점
// Seoul, Yongsan-gu, Hangangno 3(sam)-ga, 16-9
// 37.532800, 126.959445

export type PlusTabNavRoute =
  | 'FreeItemsScreen'
  | 'PaidItemsScreen'
  | 'ShareItemsScreen'
  | 'MessagesScreen'
  | 'ItemsListScreen'
  | 'DGPMapScreen'

export interface Region {
  latitude: number
  longitude: number
  latitudeDelta: number
  longitudeDelta: number
}

type State = {
  region: {
    latitude: number
    longitude: number
    latitudeDelta: number
    longitudeDelta: number
  }
  // newRegion: {
  //   latitude: number
  //   longitude: number
  //   latitudeDelta: number
  //   longitudeDelta: number
  // }
  latitude: number
  longitude: number
  latitudeDelta: number
  longitudeDelta: number
  geolocationProcessing: boolean
  refreshing: boolean
  refreshToggle: boolean
  filterVisible: boolean
  focusedItem: number
  currentAddress: string
  newLat: number
  newLon: number
  newLat1: number
  newLon2: number
  search: string
}

const myApiKey = 'AIzaSyC-iGjkqX80lmduZeOzOQ3Ra5FjyhIrzuI'

export default class DGPMapScreen extends React.Component<
  {
    navigation: CompositeNavigationProp<
      BottomTabNavigationProp<DamogoPlusTabNavParamList, 'DGPMapScreen'>,
      StackNavigationProp<MainStackParamList>
    >
  },
  State
> {
  state = {
    region:
      // INITIAL REGION SET || INITIAL REGION SET || INITIAL REGION SET || INITIAL REGION SET || INITIAL REGION SET ||
      Config.lat && Config.lon
        ? {
            latitude: Config.lat,
            longitude: Config.lon,
            latitudeDelta: LATITUDE_DELTA,
            longitudeDelta: LONGITUDE_DELTA
          }
        : {
            // Between Indonesia and Korea
            // latitude: 37.5328,
            // longitude: 126.959439,
            // LESS THAN GIVEN LATITUDE BY
            // latitude: 17.002975, // 17.002765 // 0.00021 ** 0.0042
            // longitude: 123.392826, // 123.3928259

            // latitude: 18.002975, // 18.0027645 // 0.0002105
            // longitude: 124.392826, // 124.3928259

            // latitude: 33, // 32.9997896 // 0.0002104
            // longitude: 110, // 109.999999

            // latitude: 50, // 49.9997897 // zoomed=0.01 0.0002103 ** zoomed=0.2 0.0042
            // longitude: 130, // 129.9999999
            // 37.53265024136798, 126.95765241980553
            latitude: 37.532805,
            longitude: 126.959453,
            latitudeDelta: ZOOMED_LATITUDE_DELTA,
            longitudeDelta: ZOOMED_LONGITUDE_DELTA
            // latitudeDelta: KOREA_INDONESIA_DELTA,
            // longitudeDelta: KOREA_INDONESIA_LON_DELTA
          },
    // newRegion: {
    //   latitude: 0,
    //   longitude: 0,
    //   latitudeDelta: ZOOMED_LATITUDE_DELTA,
    //   longitudeDelta: ZOOMED_LONGITUDE_DELTA
    // },
    latitude: 0,
    longitude: 0,
    latitudeDelta: ZOOMED_LATITUDE_DELTA,
    longitudeDelta: ZOOMED_LONGITUDE_DELTA,
    pins: [],
    refreshing: false,
    refreshToggle: false,
    searchStr: '',
    filterVisible: false,
    focusedItem: 1,
    geolocationProcessing: true,
    currentAddress: '',
    newLat: 0,
    newLon: 0,
    newLat1: 0,
    newLon2: 0,
    search: ''
  }
  locationWatcher: number | null = null
  backHandler?: {remove: () => void}
  // map: Map | null = null
  map

  // ON REGION CHANGE COMPLETE || ON REGION CHANGE COMPLETE || ON REGION CHANGE COMPLETE ||ON REGION CHANGE COMPLETE ||
  onRegionChange = (region: Region) => {
    console.log(`new region ${region.latitude}`)
    this.setState(
      {
        // newRegion

        // newRegion: {
        //   latitude: region.latitude,
        //   longitude: region.longitude,
        //   latitudeDelta: ZOOMED_LATITUDE_DELTA,
        //   longitudeDelta: ZOOMED_LONGITUDE_DELTA
        // }
        latitude: region.latitude,
        longitude: region.longitude,
        latitudeDelta: ZOOMED_LATITUDE_DELTA,
        longitudeDelta: ZOOMED_LONGITUDE_DELTA
      },
      () =>
        console.log(
          // `On region change: ${this.state.newRegion.latitude}, ${
          //   this.state.newRegion.longitude
          // }`
          `On region change: ${this.state.latitude}, ${this.state.longitude}`
        )
    )
    // if (this.state.newRegion.latitude && this.state.newRegion.longitude) {
    //   this.fetchAddress(
    //     this.state.newRegion.latitude,
    //     this.state.newRegion.longitude
    //   )
    // }
    if (this.state.latitude && this.state.longitude) {
      this.fetchAddress(this.state.latitude, this.state.longitude)
    }
  }

  fetchAddress = (lat: number, lon: number) => {
    fetch(
      'https://maps.googleapis.com/maps/api/geocode/json?address=' +
        lat +
        ',' +
        lon +
        '&key=' +
        myApiKey
    )
      .then(response => response.json())
      .then(responseJson => {
        const addressRes = JSON.stringify(
          responseJson.results[0].formatted_address
        )
        Config.address = addressRes
        this.setState({
          // currentAddress: responseJson.results[0].formatted_address
          currentAddress: addressRes
        })
        // console.log(JSON.stringify(responseJson))
      })
  }

  fetchSearch = async () => {
    await fetch(
      'https://maps.googleapis.com/maps/api/geocode/json?address=' +
        this.state.search.replace(/ /g, '+') +
        '&key=' +
        myApiKey
    )
      .then(response => response.json())
      .then(responseJson => {
        const res = responseJson.results[0].geometry.location
        console.log('fetch search')
        this.setState({
          newLat1: res.lat,
          newLon2: res.lng
        })
      })
    this.moveToUserPosition1()
  }

  // GEOLOCATION WATCH POSITION || GEOLOCATION WATCH POSITION ||GEOLOCATION WATCH POSITION ||GEOLOCATION WATCH POSITION ||
  handleRequestAndWatch() {
    Config.androidCheckOrRequest().then(() => {
      this.locationWatcher = Geolocation.watchPosition(
        position => {
          // Update the app's copies of the lat/lon.
          Config.lat = position.coords.latitude
          Config.lon = position.coords.longitude
          Config.log(
            5,
            'DGPMap: watchPosition: coords:',
            position.coords.latitude,
            position.coords.longitude
          )
          this.setState({geolocationProcessing: false})
        },
        error => {
          Config.log(1, 'DGPMap: moveToUserPosition: CATCH:', error)
          Alert.alert(error.message)
        }
      )
    })
  }

  componentDidMount() {
    fetch(
      'https://maps.googleapis.com/maps/api/geocode/json?address=' +
        17.002975 +
        ',' +
        123.392826 +
        '&key=' +
        myApiKey
    )
      .then(response => response.json())
      .then(responseJson => {
        // Config.address = JSON.stringify(
        //   responseJson.results[0].formatted_address
        // )
        this.setState({
          currentAddress: responseJson.results[0].formatted_address
        })
        console.log('Initial fetch')
      })
      .catch(error => console.log(`Initial fetch: ${error}`))

    this.handleRequestAndWatch()
  }

  componentWillUnmount() {
    Config.log(3, 'StoreMap: componentWillUnmount.')
    if (this.locationWatcher !== null) {
      Geolocation.clearWatch(this.locationWatcher)
    }

    this.backHandler && this.backHandler.remove()
    this.removeBlurListener()
    this.removeFocusListener()
  }

  removeFocusListener = this.props.navigation.addListener('focus', () => {
    Config.log(
      3,
      'StoreMap: didFocus. Config.newLat: ',
      Config.newLat,
      'newLon: ',
      Config.newLon,
      'newStoreId: ',
      Config.newStoreId
    )
    if (
      Config.newLat !== 0 &&
      Config.newLon !== 0 &&
      Config.newStoreId !== 0 &&
      this.map
    ) {
      this.map.animateToRegion(
        {
          latitude: Config.newLat,
          longitude: Config.newLon,
          latitudeDelta: ZOOMED_LATITUDE_DELTA,
          longitudeDelta: ZOOMED_LONGITUDE_DELTA
        },
        1000
      )
      Config.newLat = 0
      Config.newLon = 0
    }
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBackPress
    )
  })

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
      return true
    } else {
      this.props.navigation.navigate('FreeItemsScreen')
      return true
    }
  }

  moveToUserPosition() {
    Config.log(3, 'moveToUserPosition')
    const newRegion = {
      latitude: Config.lat,
      longitude: Config.lon,
      latitudeDelta: ZOOMED_LATITUDE_DELTA,
      longitudeDelta: ZOOMED_LONGITUDE_DELTA
    }
    Config.log(3, {newRegion})
    this.map && this.map.animateToRegion(newRegion, 500)
  }

  moveToUserPosition1() {
    Config.log(3, 'moveToUserPosition')
    const newRegion1 = {
      latitude: this.state.newLat1,
      longitude: this.state.newLon2,
      latitudeDelta: ZOOMED_LATITUDE_DELTA,
      longitudeDelta: ZOOMED_LONGITUDE_DELTA
    }
    // Config.log(3, {newRegion1})
    this.map && this.map.animateToRegion(newRegion1, 500)
  }

  render() {
    const {region} = this.state
    const {latitude, longitude} = this.state
    const {currentAddress} = this.state
    return (
      <View style={styles.container}>
        <View style={styles.map}>
          {/* <HomeNavHeader containerStyle={{paddingTop: 0}} /> */}
          <HomeNavHeader
            leftIcon={
              <TouchableOpacity onPress={() => this.props.navigation.goBack()}>
                <BackIcon />
              </TouchableOpacity>
            }
            leftIconStyle={{left: scaledSize(17)}}
            title={Config.i18n('damogoPlusMapTitle')}
            isWhiteBg={true}
            titleStyle={styles.headerTitle}
          />
          <MapView
            ref={ref => {
              this.map = ref
            }}
            // style={styles.map}
            style={[StyleSheet.absoluteFill, {zIndex: 0}]}
            provider={PROVIDER_GOOGLE}
            initialRegion={region}
            onRegionChangeComplete={this.onRegionChange}
          />
          <View style={styles.markerFixed}>
            <MapPin style={styles.marker} />
            <MapPinEllipse />
          </View>
        </View>
        {/* <View
          style={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            height: 150,
            width: 300
          }}>
          <DGText style={styles.region}>
            {JSON.stringify(this.state.newRegion, null, 2)}
          </DGText>
        </View> */}
        <TouchableOpacity
          style={styles.locationButton}
          onPress={() => {
            if (this.state.geolocationProcessing) {
              this.handleRequestAndWatch()
              this.fetchAddress(Config.lat, Config.lon)
            } else {
              this.moveToUserPosition()
              this.fetchAddress(Config.lat, Config.lon)
            }
          }}>
          <LocateMe style={styles.locateMeIcon} />
          <DGText style={styles.locateMe}>{Config.i18n('locateMe')}</DGText>
        </TouchableOpacity>
        <View style={styles.bottom}>
          <View
            style={{
              width: scaledSize(56),
              borderRadius: scaledSize(28),
              borderWidth: scaledSize(2),
              borderColor: Styles.colors.midGrey6,
              marginTop: scaledSize(25)
            }}
          />
          <View style={styles.currentLocation}>
            <CurrentLocation />
            <DGText style={styles.currentLocationText}>
              {Config.i18n('currentLocation')}
            </DGText>
          </View>
          <DGText style={styles.currentAddress}>
            {currentAddress ? currentAddress.replace(/["]+/g, '') : ''}
          </DGText>
          <DGTextInput
            style={styles.inputText}
            placeholder="Cari nama batas lokasi"
            iconWrapperStyle={styles.iconWrap} // IDK why extra bottom padding
            icon={<SearchIcon />}
            styleWrapper={styles.styleWrapper}
            value={this.state.search}
            onChangeText={(search: string) => this.setState({search})}
            onEndEditing={this.fetchSearch}
          />
          <DGButton
            onPress={() => {
              console.log(`On save: ${Config.lat}, ${Config.lon}`)
              Config.lat = latitude
              Config.lon = longitude
              console.log(`On save: ${Config.lat}, ${Config.lon}`)
            }}
            // ADD TODO API \\ ADD TODO API \\ ADD TODO API \\ ADD TODO API \\ ADD TODO API \\ ADD TODO API \\
            style={styles.applyButton}>
            <DGText style={styles.applyButtonText}>Simpan</DGText>
          </DGButton>
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  search: {
    position: 'absolute',
    top: height / 9
  },
  map: {
    flex: 1
  },
  markerFixed: {
    left: '50%',
    marginLeft: -19,
    marginTop: -12,
    position: 'absolute',
    top: '50%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  marker: {
    marginBottom: 10
  },
  iconWrap: {
    paddingTop: 5,
    paddingLeft: 20
  },
  styleWrapper: {
    width: '90%',
    borderRadius: 3,
    paddingVertical: scaledSize(0),
    alignSelf: 'center',
    marginTop: scaledSize(10),
    marginBottom: scaledSize(20)
  },
  inputText: {
    fontSize: scaledSize(15)
  },
  plus: {
    color: Styles.colors.carouselBackground,
    fontSize: scaledSize(25)
  },
  headerTitle: {
    fontWeight: 'bold',
    fontSize: scaledSize(24),
    lineHeight: scaledSize(28),
    color: 'black'
  },
  locateMe: {
    fontSize: scaledSize(15),
    lineHeight: scaledSize(24),
    color: Styles.colors.carouselBackground,
    paddingLeft: scaledSize(15)
  },
  locateMeIcon: {
    position: 'absolute',
    left: 0
  },
  locationButton: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    alignSelf: 'center',
    bottom: height / 3.5 + scaledSize(15),
    height: scaledSize(32),
    width: width / 2.26,
    borderRadius: width / 4.52,
    backgroundColor: Styles.colors.backgroundWhite
  },
  myLocationWrapper: {
    position: 'absolute',
    top: 20,
    right: 10,
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center'
  },
  myLocationIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: Styles.colors.backgroundBlue,
    fontSize: 20
  },
  bottom: {
    position: 'absolute',
    bottom: 0,
    alignItems: 'center',
    height: height / 3.5,
    width: '100%',
    borderTopRightRadius: width / 20,
    borderTopLeftRadius: width / 20,
    backgroundColor: Styles.colors.backgroundWhite
  },
  currentLocation: {
    flexDirection: 'row',
    width: width / 3,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: scaledSize(12)
  },
  currentLocationText: {
    textAlign: 'center',
    paddingLeft: scaledSize(5.5),
    lineHeight: scaledSize(24),
    fontSize: scaledSize(15)
    // letterSpacing: scaledSize(1)
  },
  currentAddress: {
    fontWeight: 'bold',
    fontSize: scaledSize(15),
    height: scaledSize(24),
    textAlign: 'center'
  },
  applyButton: {
    position: 'absolute',
    bottom: '10%',
    width: '90%',
    borderRadius: 3,
    backgroundColor: Styles.colors.carouselBackground,
    marginVertical: scaledSize(7)
  },
  applyButtonText: {
    color: Styles.colors.backgroundWhite
  }
})

// 'https://maps.googleapis.com/maps/api/geocode/json?address=1600+Amphitheatre+Parkway,+Mountain+View,+CA&key=YOUR_API_KEY'

// this.fetchSearch()
// fetch(
//   'https://maps.googleapis.com/maps/api/geocode/json?address=' +
//     '1600' +
//     'Amphitheatre' +
//     'Parkway,' +
//     'Mountain' +
//     'View,' +
//     'CA' +
//     '&key=' +
//     myApiKey
// )
//   .then(response => response.json())
//   .then(
//     responseJson => {
//       const res = responseJson.results[0].geometry.location
//       this.setState({
//         newLat1: res.lat,
//         newLon2: res.lng
//       })
//     }
// Config.address = JSON.stringify(
//   responseJson.results[0].formatted_address
// )
// this.setState({
//   currentAddress: responseJson.results[0].formatted_address
// })
// console.log(Config.address)
// console.log(
//   'ADDRESS GEOCODE is BACK!! => ' +
//     JSON.stringify(responseJson.results[0].formatted_address)
// )

// setTimeout(() => {
//   this.fetchAddress()
// }, 2000)

// if (this.state.geolocationProcessing === false) {
//   this.fetchAddress()
// }

// renderMyLocationButton() {
//   return (
//     <TouchableOpacity
//       style={styles.myLocationWrapper}
//       onPress={() => {
//         this.state.geolocationProcessing
//           ? this.handleRequestAndWatch() // in case user denied and wants to invoke request again.
//           : this.moveToUserPosition() // start watching user's position when he clicks the GPS button
//       }}>
//       {this.state.geolocationProcessing ? (
//         <ActivityIndicator />
//       ) : (
//         <>
//           <DGText style={styles.myLocationIcon}>{'\uf05b'}</DGText>
//         </>
//       )}
//     </TouchableOpacity>
//   )
// }
