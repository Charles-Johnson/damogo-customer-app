import React from 'react'
import {
  View,
  StyleSheet,
  Dimensions,
  Alert,
  BackHandler,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Animated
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
  newRegion: {
    latitude: number
    longitude: number
    latitudeDelta: number
    longitudeDelta: number
  }
  geolocationProcessing: boolean
  refreshing: boolean
  refreshToggle: boolean
  filterVisible: boolean
  focusedItem: number
  currentAddress: string
  newLat: number
  newLon: number
  searchLat: number
  searchLon: number
  search: string
  springAnim: Animated.Value
  scale: number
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
      Config.lat && Config.lon
        ? {
            latitude: Config.lat,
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
    newRegion: {
      latitude: 0,
      longitude: 0,
      latitudeDelta: ZOOMED_LATITUDE_DELTA,
      longitudeDelta: ZOOMED_LONGITUDE_DELTA
    },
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
    searchLat: 0,
    searchLon: 0,
    search: '',
    springAnim: new Animated.Value(0),
    scale: new Animated.Value(2)
  }
  locationWatcher: number | null = null
  backHandler?: {remove: () => void}
  map: MapType | null = null

  springAnimationUp = () => {
    Animated.spring(this.state.springAnim, {
      toValue: -35
    }).start()

    Animated.timing(this.state.scale, {
      toValue: 1,
      duration: 150
    }).start()
  }

  springAnimationDown = () => {
    Animated.spring(this.state.springAnim, {
      toValue: 0,
      friction: 4
    }).start()

    Animated.timing(this.state.scale, {
      toValue: 2,
      duration: 150
    }).start()
  }

  onRegionChange = (region: Region) => {
    console.log(`new region ${region.latitude}`)
    this.setState(
      prevState => ({
        newRegion: {
          ...prevState.newRegion,
          latitude: region.latitude,
          longitude: region.longitude
        }
      }),
      () => {
        console.log(
          `On region change: ${this.state.newRegion.latitude}, ${
            this.state.newRegion.longitude
          }`
        )
        if (this.state.newRegion.latitude && this.state.newRegion.longitude) {
          this.fetchAddress(
            this.state.newRegion.latitude,
            this.state.newRegion.longitude
          )
        }
        this.springAnimationDown()
      }
    )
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

  searchAlert = () => {
    Alert.alert(
      'Error retrieving address',
      'Please, Provide more detailed address',
      [{text: 'OK', onPress: () => console.log('OK Pressed')}],
      {cancelable: false}
    )
  }

  fetchSearch = async () => {
    try {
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
            searchLat: res.lat,
            searchLon: res.lng,
            search: ''
          })
        })
      this.moveToSearchPosition()
    } catch (error) {
      console.log(error)
      this.searchAlert()
    }
  }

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
          // if (Config.lon && Config.lat) {
          //   this.fetchAddress(Config.lat, Config.lon)
          // }
        },
        error => {
          Config.log(1, 'DGPMap: moveToUserPosition: CATCH:', error)
          Alert.alert(error.message)
        }
      )
    })
  }

  componentDidMount() {
    this.handleRequestAndWatch()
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
    this.map && this.map.mapview.animateToRegion(newRegion, 500)
  }

  moveToSearchPosition() {
    Config.log(3, 'moveToSearchPosition')
    const searchRegion = {
      latitude: this.state.searchLat,
      longitude: this.state.searchLon,
      latitudeDelta: ZOOMED_LATITUDE_DELTA,
      longitudeDelta: ZOOMED_LONGITUDE_DELTA
    }
    // Config.log(3, {searchRegion})
    this.map && this.map.mapview.animateToRegion(searchRegion, 500)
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
      this.map.mapview.animateToRegion(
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

  render() {
    // const {region} = this.state
    const {latitude, longitude} = this.state.newRegion
    const {currentAddress} = this.state
    const dynamicStyle = {
      transform: [{translateY: this.state.springAnim}]
    }
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
        style={styles.container}>
        <View style={styles.map}>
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
            containerStyle={{zIndex: 1}}
          />
          <MapView
            ref={ref => {
              this.map = ref
            }}
            style={styles.map}
            provider={PROVIDER_GOOGLE}
            initialRegion={this.state.region}
            onRegionChangeComplete={this.onRegionChange}
            onRegionChange={this.springAnimationUp}
          />
          <View style={styles.markerFixed}>
            <Animated.View style={[dynamicStyle, {paddingBottom: 10}]}>
              <MapPin />
            </Animated.View>
            <View>
              <Animated.View
                style={{
                  transform: [{scale: this.state.scale}],
                  paddingBottom: 10
                }}>
                <MapPinEllipse />
              </Animated.View>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.locationButton}
          onPress={() => {
            if (this.state.geolocationProcessing) {
              this.handleRequestAndWatch()
              // this.fetchAddress(Config.lat, Config.lon)
            } else {
              this.moveToUserPosition()
              // this.fetchAddress(Config.lat, Config.lon)
            }
          }}>
          <LocateMe style={styles.locateMeIcon} />
          <DGText style={styles.locateMe}>{Config.i18n('locateMe')}</DGText>
        </TouchableOpacity>
        <View style={styles.bottomContainer}>
          <TouchableOpacity onPress={() => Keyboard.dismiss()}>
            <View style={styles.line} />
          </TouchableOpacity>
          <View style={styles.currentLocationContainer}>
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
            onSubmitEditing={this.fetchSearch}
          />
          <DGButton
            onPress={() => {
              Config.lat = latitude
              Config.lon = longitude
            }}
            // ADD TODO API \\ ADD TODO API \\ ADD TODO API \\ ADD TODO API \\ ADD TODO API \\ ADD TODO API \\
            style={styles.applyButton}>
            <DGText style={styles.applyButtonText}>Simpan</DGText>
          </DGButton>
        </View>
      </KeyboardAvoidingView>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff'
  },
  search: {
    position: 'absolute',
    top: height / 9
  },
  map: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    zIndex: 0,
    marginTop: 10
  },
  markerFixed: {
    left: '50%',
    marginLeft: -19,
    marginTop: -48,
    position: 'absolute',
    // top: '50%',
    bottom: '48%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  marker: {
    marginBottom: 10
  },
  ellipse: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: Styles.colors.medBlue1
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
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    left: '27.9%',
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
  bottomContainer: {
    alignSelf: 'flex-end',
    alignItems: 'center',
    height: height / 3.5,
    width: '100%',
    borderTopRightRadius: width / scaledSize(20),
    borderTopLeftRadius: width / scaledSize(20),
    backgroundColor: Styles.colors.backgroundWhite
  },
  line: {
    width: scaledSize(56),
    borderRadius: scaledSize(28),
    borderWidth: scaledSize(2),
    borderColor: Styles.colors.midGrey6,
    marginTop: scaledSize(15),
    marginBottom: scaledSize(7)
  },
  currentLocationContainer: {
    flex: 1,
    flexDirection: 'row',
    width: width / 3,
    justifyContent: 'center',
    alignItems: 'center'
    // paddingTop: scaledSize(12)
  },
  currentLocationText: {
    textAlign: 'center',
    paddingLeft: scaledSize(5.5),
    lineHeight: scaledSize(24),
    fontSize: scaledSize(15)
  },
  currentAddress: {
    flex: 1.5,
    marginVertical: scaledSize(7),
    fontWeight: 'bold',
    fontSize: scaledSize(15),
    height: scaledSize(24),
    textAlign: 'center',
    width: '90%'
  },
  inputText: {
    flex: 1,
    fontSize: scaledSize(15)
  },
  applyButton: {
    flex: 2,
    width: '90%',
    borderRadius: 3,
    backgroundColor: Styles.colors.carouselBackground,
    marginBottom: scaledSize(25),
    marginTop: scaledSize(15),
    marginVertical: 0
  },
  applyButtonText: {
    color: Styles.colors.backgroundWhite
  }
})
