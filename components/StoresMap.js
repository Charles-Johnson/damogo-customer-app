import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Text,
    FlatList,
    Dimensions,
} from 'react-native';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
// import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import DGFavorites from './common/DGFavorites';
import FilterModal from './common/FilterModal';

import ApiConn from './services/ApiConn';
import Supercluster from './services/Supercluster';

// import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import { Marker, Callout } from 'react-native-maps';

import ClusteredMapView from 'react-native-maps-super-cluster'

let { width, height } = Dimensions.get('window');
const ASPECT_RATIO = width / height;
// const LATITUDE_DELTA = 0.0922;
const LATITUDE_DELTA = 0.5;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;
// const LATITUDE_DELTA = 12;
// const LONGITUDE_DELTA = 12;

export default class StoreMap extends React.Component {

    // state = {
    //     region: {
    //         latitude: 0,
    //         longitude: 0,
    //         latitudeDelta: LATITUDE_DELTA,
    //         longitudeDelta: LONGITUDE_DELTA,
    //     },
    //     clusters: null,
    //     // data: [], // helds renderable clusters and markers
    //     // region: props.region || props.initialRegion, // helds current map region
    // };
    state = {
        region: {
            latitude: 0,
            longitude: 0,
            latitudeDelta: LATITUDE_DELTA,
            longitudeDelta: LONGITUDE_DELTA,
        },
        pins: [],
    }

    blurListener = null;
    focusListener = null;
    locationWatcher = null;

    componentDidMount() {
        Config.log(3, "StoreMap: componentDidMount.");

        // Listen for any changes in the templates list.
        Config.addOffersUpdatedListener(this.offersUpdatedHandler);  // Can't use an anonymous arrow function here, since we need the reference to remove, later.

        this.blurListener = this.props.navigation.addListener('willBlur', () => {
            Config.log(3, "StoreMap: willBlur.");
            if (this.locationWatcher !== null) {
                // Config.log(5, "StoreMap: willBlur: clearing out the locationWatcher:", this.locationWatcher);
                navigator.geolocation.clearWatch(this.locationWatcher);
                navigator.geolocation.stopObserving();
                this.locationWatcher = null;
            }
        });

        this.focusListener = this.props.navigation.addListener('didFocus', () => {
            Config.log(3, "StoreMap: didFocus.");
            this.locationWatcher = navigator.geolocation.watchPosition(
                (position) => {
                    Config.log(5, "StoreMap: watchPosition: position:", position);
                    // Update the app's copies of the lat/lon.
                    Config.lat = position.coords.latitude;
                    Config.lon = position.coords.longitude;

                    // Update the map.
                    // this.setState({
                    //     region: {
                    //         latitude: position.coords.latitude,
                    //         longitude: position.coords.longitude,
                    //         latitudeDelta: LATITUDE_DELTA,
                    //         longitudeDelta: LONGITUDE_DELTA,
                    //     }
                    // });

                    this.setState({
                        region: {
                            latitude: 37.5665,
                            longitude: 126.9780,
                            latitudeDelta: LATITUDE_DELTA,
                            longitudeDelta: LONGITUDE_DELTA,
                        }
                    });
                }
            );
            // Config.log(5, "StoreMap: didFocus: locationWatcher:", this.locationWatcher);
        });

        // this.createCluster();

        // this.setState({
        //     region: {
        //         latitude: Config.lat,
        //         longitude: Config.lon,
        //         latitudeDelta: LATITUDE_DELTA,
        //         longitudeDelta: LONGITUDE_DELTA,
        //     }
        // });

        this.generatePoints();
    }

    componentWillUnmount() {
        Config.log(3, "StoreMap: componentWillUnmount.");
        if (this.locationWatcher !== null) navigator.geolocation.clearWatch(this.locationWatcher);

        this.blurListener.remove();
        this.focusListener.remove();

        Config.removeOffersUpdatedListener(this.offersUpdatedHandler);  // Should be the same function and reference as when it was added, prior.
    }

    offersUpdatedHandler = () => {  // Have to bind here, since the function reference has to be the same when adding and removing.
        Config.log(3, "StoreMap: offersUpdatedHandler: handler: List updated.");

        // this.createCluster();

        // this.setState({ refreshToggle: !this.state.refreshToggle, refreshing: false, });  // Stop the spinner! Refresh page with results!
    }

    // onRegionChangeComplete = (region) => {
    //     Config.log(3, "StoreMap: onRegionChangeComplete: region:", region);

    //     let data = this.getClusters(region);

    //     this.setState({ region, data });
    // }

    // getClusters = (region) => {
    //     Config.log(3, "StoreMap: getClusters: region:", region);

    //     const bbox = regionToBoundingBox(region);
    //     const viewport = (region.longitudeDelta) >= 40 ? { zoom: this.props.minZoom } : GeoViewport.viewport(bbox, this.dimensions)

    //     return this.index.getClusters(bbox, viewport.zoom)
    // }

    // regionToBoundingBox = (region) => {
    //     Config.log(3, "StoreMap: regionToBoundingBox: region:", region);

    //     let lngD;
    //     if (region.longitudeDelta < 0) lngD = region.longitudeDelta + 360;
    //     else lngD = region.longitudeDelta;

    //     return ([
    //         region.longitude - lngD, // westLng - min lng
    //         region.latitude - region.latitudeDelta, // southLat - min lat
    //         region.longitude + lngD, // eastLng - max lng
    //         region.latitude + region.latitudeDelta // northLat - max lat
    //     ])
    // }

    // createCluster() {
    //     const results = {
    //         type: 'MapCollection',
    //         features: [],
    //     };

    //     Config.allOffers.map((value, key) => {
    //         array = {
    //             type: 'Map',
    //             properties: {
    //                 id: value.store_id,
    //                 name: value.store_name,
    //                 lat_x: value.lat,
    //                 long_x: value.lon,
    //             },
    //             geometry: {
    //                 type: 'Point',
    //                 coordinates: [
    //                     value.lon,
    //                     value.lat,
    //                 ],
    //             },
    //         };
    //         // Config.log(5, "StoreMap: createCluster: map: array:", array);
    //         results.features.push(array);
    //     });

    //     const index = new Supercluster({
    //         radius: 60,
    //         maxZoom: 15,  // Default: 16
    //         nodeSize: 128,  // Default: 64
    //     });

    //     index.load(results.features);

    //     this.setState({ clusters: index, });
    // }

    // createRegions() {
    //     // Config.log(5, "StoreMap: createRegions: this.state.clusters:", this.state.clusters);
    //     const padding = 0;

    //     const markers = this.state.clusters.getClusters([
    //         this.state.region.longitude - (this.state.region.longitudeDelta * (0.5 + padding)),
    //         this.state.region.latitude - (this.state.region.latitudeDelta * (0.5 + padding)),
    //         this.state.region.longitude + (this.state.region.longitudeDelta * (0.5 + padding)),
    //         this.state.region.latitude + (this.state.region.latitudeDelta * (0.5 + padding)),
    //     ], this.getZoomLevel());

    //     return markers.map(marker => this.renderMarkers(marker));
    // }

    // getZoomLevel(region = this.state.region) {
    //     const angle = region.longitudeDelta;
    //     const level = Math.round(Math.log(360 / angle) / Math.LN2);
    //     return level;
    // }

    // renderMarkers(inMarker) {
    //     Config.log(3, "StoreMap: renderMarkers: inMarker:", inMarker);
    //     // <MapView.Marker coordinate={this.state.region} />
    // }

    // render() {
    //     Config.log(3, "StoreMap: render.");

    //     // const { region } = this.props;

    //     let allMarkers = null;
    //     if (this.state.clusters !== null) allMarkers = this.createRegions();

    //     return (
    //         <View style={styles.container}>
    //             <MapView
    //                 provider={PROVIDER_GOOGLE}
    //                 showsUserLocation={true}
    //                 style={styles.map}
    //                 region={this.state.region}
    //             // onRegionChange={region => this.setState({ region })}
    //             // onRegionChangeComplete={region => this.setState({ region })}
    //             >
    //                 {/* <MapView.Marker coordinate={this.state.region} /> */}
    //                 {allMarkers}
    //             </MapView>
    //         </View>
    //     );
    // }

    onRegionChange(inRegion) {
        // this.state.region.setValue(region);
        this.setState({ region: inRegion, })
    }

    renderCluster = (cluster, onPress) => {
        const pointCount = cluster.pointCount,
            coordinate = cluster.coordinate,
            clusterId = cluster.clusterId

        // use pointCount to calculate cluster size scaling
        // and apply it to "style" prop below

        // eventually get clustered points by using
        // underlying SuperCluster instance
        // Methods ref: https://github.com/mapbox/supercluster
        // const clusteringEngine = this.map.getClusteringEngine(),
        //     clusteredPoints = clusteringEngine.getLeaves(clusterId, 100)

        return (
            <Marker identifier={`cluster-${clusterId}`} coordinate={coordinate} onPress={onPress}>
                <View style={styles.clusterContainer}>
                    <Text style={styles.clusterText}>
                        {pointCount}
                    </Text>
                </View>
                {
                    /*
                      Eventually use <Callout /> to
                      show clustered point thumbs, i.e.:
                      <Callout>
                        <ScrollView>
                          {
                            clusteredPoints.map(p => (
                              <Image source={p.image}>
                            ))
                          }
                        </ScrollView>
                      </Callout>
          
                      IMPORTANT: be aware that Marker's onPress event isn't really consistent when using Callout.
                     */
                }
            </Marker>
        )
    }

    renderMarker = (pin) => {
        return (
            <Marker identifier={`pin-${pin.id}`} key={pin.id} coordinate={pin.location} />
        )
    }


    generatePoints() {
        let allPoints = [];
        Config.allOffers.map((thisItem) => {
            allPoints.push({
                id: thisItem.store_id,
                name: thisItem.store_name,
                location: {
                    latitude: parseFloat(thisItem.lat),
                    longitude: parseFloat(thisItem.lon),
                }
            });
        });

        this.setState({ pins: allPoints, });
    }

    render() {
        return (
            <View style={styles.container} style={{ flex: 1 }}>

                {/* Cluster Map Example */}
                <ClusteredMapView
                    ref={map => { this.map = map }}
                    style={{ flex: 1 }}
                    data={this.state.pins}
                    renderMarker={this.renderMarker}
                    renderCluster={this.renderCluster}
                    region={this.state.region}
                    onRegionChange={() => this.onRegionChange()}
                >
                    {/* 
                Markers rendered as children of ClusteredMapView are not taken in account by the clustering feature,
                they will just act as they were rendered within a normal react-native-maps instance
              */}
                    {/* <Marker coordinate={{ latitude: 44.710968, longitude: 10.640131 }} pinColor={'#65bc46'} /> */}
                </ClusteredMapView>

                {/* Header - Control Test Bar */}
                {/* <View style={styles.controlBar}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={this.reload}>
                        <Text style={styles.text}>Reload</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={this.loadMore}>
                        <Text style={styles.text}>Load more</Text>
                    </TouchableOpacity>
                </View>
                <Image
                    resizeMode='contain'
                    source={require('./simbol.png')}
                    style={{ position: 'absolute', bottom: 8, right: 8, width: 64, height: 64 }} /> */}
            </View>
        )
    }
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        height: 400,
        width: 400,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    mainBody: {
        paddingBottom: 0,
    },

    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F5FCFF',
    },
    clusterContainer: {
        width: 30,
        height: 30,
        padding: 6,
        borderWidth: 1,
        borderRadius: 15,
        alignItems: 'center',
        borderColor: '#65bc46',
        justifyContent: 'center',
        backgroundColor: 'white',
    },
    clusterText: {
        fontSize: 13,
        color: '#65bc46',
        fontWeight: '500',
        textAlign: 'center',
    },
    controlBar: {
        top: 24,
        left: 25,
        right: 25,
        height: 40,
        borderRadius: 20,
        position: 'absolute',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        backgroundColor: 'white',
        justifyContent: 'space-between',
    },
    button: {
        paddingVertical: 8,
        paddingHorizontal: 20,
    },
    novaLabLogo: {
        right: 8,
        bottom: 8,
        width: 64,
        height: 64,
        position: 'absolute',
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold'
    },
    clusterContainer: {
        width: 24,
        height: 24,
        borderWidth: 1,
        borderRadius: 12,
        alignItems: 'center',
        borderColor: '#65bc46',
        justifyContent: 'center',
        backgroundColor: '#fff'
    },
    counterText: {
        fontSize: 14,
        color: '#65bc46',
        fontWeight: '400'
    },
    calloutStyle: {
        width: 64,
        height: 64,
        padding: 8,
        borderRadius: 8,
        borderColor: '#65bc46',
        backgroundColor: 'white',
    },
});