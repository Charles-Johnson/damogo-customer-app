declare module 'react-native-maps-super-cluster' {
  type Region = {
    latitude: number
    longitude: number
    latitudeDelta: number
    longitudeDelta: number
  }
  type MapRef = {
    animateToRegion: (region: Region, time: number) => void
  }
  export type Map = {
    getMapRef: () => MapRef
    mapview: MapRef
  }
  type LatLng = {latitude: number; longitude: number}
  export type Pin = {
    numOffers: number
    id: number
    name: string
    location: LatLng
    store_type:
      | 'RESTAURANT'
      | 'COFFEE_SHOP'
      | 'BAKERY'
      | 'GROCERY'
      | 'SHARER'
      | 'FARM_PRODUCE'
      | 'UNKNOWN'
  }
  const ClusteredMapView: (props: {
    ref: (ref: Map) => void
    provider: 'google'
    style: object
    data: Pin[]
    renderMarker: (pin: Pin) => JSX.Element
    renderCluster: (
      cluster: {
        clusterId: string
        coordinate: LatLng
        pointCount: number
      },
      onPress?: ((event: any) => void) | undefined
    ) => JSX.Element
    initialRegion: Region
    showsUserLocation: boolean
    onMapReady?: () => void
  }) => JSX.Element
  export default ClusteredMapView
}

declare module '*.svg' {
  import {SvgProps} from 'react-native-svg'
  const content: React.FC<SvgProps>
  export default content
}

declare module '*.graphql' {
  import {DocumentNode} from 'graphql'

  const value: DocumentNode
  export default value
}
