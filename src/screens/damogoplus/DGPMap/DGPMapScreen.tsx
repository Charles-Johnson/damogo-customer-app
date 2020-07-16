import React from 'react'
import {View, StyleSheet, Dimensions} from 'react-native'
import DGText from 'src/components/DGText'
import HomeNavHeader from 'src/components/HomeNavHeader'
// import Config from 'src/config/Config'
import BackIcon from 'assets/svgs/back.svg'
import LocateMe from 'assets/svgs/locate-me.svg'
import CurrentLocation from 'assets/svgs/current-location.svg'
import SearchIcon from 'assets/svgs/dgp-search.svg'

import {TouchableOpacity} from 'react-native-gesture-handler'
import DGTextInput from 'src/components/DGTextInput'
import DGButton from 'src/components/DGButton'
import Config from 'src/config/Config'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import Styles from 'src/config/Styles'

import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoPlusTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import MapView, {PROVIDER_GOOGLE} from 'react-native-maps'
import MapPin from 'assets/svgs/map-pin.svg'
import MapPinEllipse from 'assets/svgs/map-pin-ellipse.svg'

const {height, width} = Dimensions.get('window')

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
  // geolocationProcessing: boolean
  // refreshing: boolean
  // refreshToggle: boolean
  // pins: Pin[]
  // filterVisible: boolean
  // focusedItem: number
}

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
    region: {
      // latitude: 37.582046,
      latitude: -6.177022,
      // longitude: 126.977966,
      longitude: 106.827097,
      latitudeDelta: 0.005,
      longitudeDelta: 0.0035
    }
  }
  // -6.177022, 106.827097
  onRegionChange = (region: Region) => {
    this.setState({
      region
    })
  }

  render() {
    const {region} = this.state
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
            title={Config.i18n('damogoPlusMapTitle')}
            isWhiteBg={true}
            titleStyle={styles.headerTitle}
          />
          <MapView
            style={styles.map}
            provider={PROVIDER_GOOGLE}
            initialRegion={region}
            onRegionChangeComplete={this.onRegionChange}
          />
          <View style={styles.markerFixed}>
            <MapPin style={styles.marker} />
            <MapPinEllipse />
          </View>
        </View>
        <View style={styles.search}>
          <DGTextInput
            style={styles.inputText}
            placeholder="Cari alamat atau lokasi anda"
            iconWrapperStyle={styles.iconWrap} // IDK why extra bottom padding
            icon={<SearchIcon />}
            styleWrapper={styles.styleWrapper}
          />
        </View>
        {/* <View style={{position: 'absolute', top: '20%', left: '10%'}}>
          <DGText style={styles.region}>
            {JSON.stringify(region, null, 2)}
          </DGText>
        </View> */}
        <View style={styles.locationButton}>
          <LocateMe style={styles.locateMeIcon} />
          <DGText style={styles.locateMe}>{Config.i18n('locateMe')}</DGText>
        </View>
        <View style={styles.bottom}>
          <View style={styles.currentLocation}>
            <CurrentLocation />
            <DGText style={styles.currentLocationText}>
              {Config.i18n('currentLocation')}
            </DGText>
          </View>
          <DGText style={styles.currentAddress}>
            Kec. Mertoyudan, Magelang
          </DGText>
          <View style={styles.addAreaContainer}>
            <DGText style={[styles.currentAddress, styles.addArea]}>
              Pilih area 1 kamu
            </DGText>
          </View>
          <DGTextInput
            style={styles.inputText}
            placeholder="Cari nama batas lokasi"
            iconWrapperStyle={styles.iconWrap} // IDK why extra bottom padding
            icon={<SearchIcon />}
            styleWrapper={styles.styleWrapper}
          />
          <View style={styles.addButton}>
            <DGText style={styles.plus}>+</DGText>
            <DGText style={styles.addAreaButton}>Tambah area</DGText>
          </View>
          <DGButton
            onPress={() => console.log('hello')}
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
  iconWrap: {
    paddingTop: 5,
    paddingLeft: 20
  },
  styleWrapper: {
    width: '90%',
    borderRadius: 3,
    alignSelf: 'center'
  },
  inputText: {
    fontSize: 15
  },
  plus: {
    color: Styles.colors.carouselBackground,
    fontSize: 25
  },
  headerTitle: {
    fontWeight: 'bold',
    fontSize: 24,
    lineHeight: 28,
    color: 'black'
  },
  addAreaContainer: {
    width: '90%'
  },
  addArea: {
    alignSelf: 'flex-start',
    marginTop: scaledSize(20),
    color: Styles.colors.carouselBackground
  },
  addAreaButton: {
    fontSize: 12,
    color: Styles.colors.carouselBackground,
    paddingLeft: 5
  },
  locateMe: {
    fontSize: 15,
    lineHeight: 24,
    color: Styles.colors.carouselBackground,
    paddingLeft: scaledSize(15)
  },
  locateMeIcon: {
    position: 'absolute',
    left: 0
  },
  currentLocation: {
    flexDirection: 'row',
    width: width / 3,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: scaledSize(28)
  },
  currentLocationText: {
    textAlign: 'center',
    paddingLeft: scaledSize(5.5),
    lineHeight: 24,
    fontSize: 15
  },
  currentAddress: {
    fontWeight: 'bold',
    fontSize: 15,
    lineHeight: 24
  },
  bottom: {
    position: 'absolute',
    bottom: 0,
    alignItems: 'center',
    height: height / 3,
    width: '100%',
    borderTopRightRadius: width / 20,
    borderTopLeftRadius: width / 20,
    backgroundColor: Styles.colors.backgroundWhite
  },
  locationButton: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    alignSelf: 'center',
    bottom: height / 3 + 15,
    height: 32,
    width: width / 2.26,
    borderRadius: width / 4.52,
    backgroundColor: Styles.colors.backgroundWhite
  },
  markerFixed: {
    left: '50%',
    marginLeft: -19,
    marginTop: -30,
    position: 'absolute',
    top: '50%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  region: {
    lineHeight: 20,
    paddingRight: 50,
    backgroundColor: 'white'
  },
  marker: {
    marginBottom: 10
  },
  addButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: width / 3.5,
    borderRadius: width / 7,
    backgroundColor: Styles.colors.lightBlue3,
    marginVertical: 10
  },
  applyButton: {
    width: '90%',
    borderRadius: 3,
    backgroundColor: Styles.colors.carouselBackground,
    marginVertical: 10
  },
  applyButtonText: {
    color: Styles.colors.backgroundWhite
  }
})
