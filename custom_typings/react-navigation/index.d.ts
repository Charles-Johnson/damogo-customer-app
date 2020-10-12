declare module 'react-native-maps-super-cluster' {
  import {WeeklySchedule} from 'src/damogo-models/Store'
  import {TimeOfDay, ZeroToSix} from 'src/damogo-models/utils'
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
    store_id: number
    name: string
    location: LatLng
    store_type: 'REST' | 'GROC' | 'BAKE' | 'COFF' | 'SHAR' | 'FARM'
    image_path: string | null
    logo_path: string | null
    open_hours: WeeklySchedule
    open_days: ZeroToSix[]
    last_order_time: TimeOfDay | null
    num_favorites: number
  }

  //will be used later
  // export type Pin = {
  //   numOffers: number
  //   id: number
  //   name: string
  //   location: LatLng
  //   store_type:
  //     | 'RESTAURANT'
  //     | 'COFFEE_SHOP'
  //     | 'BAKERY'
  //     | 'GROCERY'
  //     | 'SHARER'
  //     | 'FARM_PRODUCE'
  //     | 'UNKNOWN'
  //   image_path: string | null | undefined
  //   logo_path: string | null | undefined
  //   // open_hours: WeeklySchedule
  //   open_days: boolean[]
  //   // last_order_time: TimeOfDay | null
  //   num_favorites: number
  // }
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
        numOffers: number
      },
      onPress?: ((event: any) => void) | undefined
    ) => JSX.Element
    initialRegion: Region
    showsUserLocation: boolean
    rotateEnabled: boolean
    pitchEnabled: boolean
    maxZoomLevel: number
    onRegionChangeComplete?: (region: Region, data: Pin[]) => void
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
