import React from 'react'
import MapView, {Circle, PROVIDER_GOOGLE, Marker} from 'react-native-maps'
import {Dimensions} from 'react-native'

const Map = () => {
  const region = {
    latitude: 37.566536, // Between Indonesia and Korea
    longitude: 126.977966,
    latitudeDelta: 0.005,
    longitudeDelta: 0.0035
  }
  return (
    <MapView
      style={{height: Dimensions.get('window').height / 4}}
      provider={PROVIDER_GOOGLE}
      //   showsUserLocation={true}
      region={region}>
      <Circle
        center={{
          latitude: 37.002975, // Between Indonesia and Korea
          longitude: 123.392826
        }}
        radius={1000}
      />
      <Marker
        pinColor={'purple'} // any color
        coordinate={{
          latitude: 37.002975, // Between Indonesia and Korea
          longitude: 123.392826
        }}
        title="My Location">
        {/* <Callout /> */}
      </Marker>
    </MapView>
  )
}
export default Map
