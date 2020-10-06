/* eslint-disable react-native/no-inline-styles */
import React from 'react'
import {Image, ImageBackground, StyleSheet} from 'react-native'
import {Store} from 'src/damogo-models'
import ClusteredMapView, {Pin, Map} from 'react-native-maps-super-cluster'
import {View} from 'react-native'
import DGText from 'src/components/DGText'
import {
  TouchableOpacity,
  TouchableWithoutFeedback
} from 'react-native-gesture-handler'
import Config from 'src/config/Config'
import Favorites from 'src/components/Favourites'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import Clock from 'src/components/svg/Clock'
import KnifeSpoon from 'src/components/svg/KnifeSpoon'
import {displayScheduledTime} from 'src/damogo-models/Store'
import Styles from 'src/config/Styles'

interface iProps {
  item: Pin
  onPress: () => void
}
const DraggableItem = (props: iProps) => {
  console.log('draggableprops:', props)
  if (props.item.cluster === true && props.item.included_stores) {
    return null
    // return props.item.included_stores.map(item => (
    //   <DraggableItem
    //     item={item}
    //     key={`${item.id}_item`}
    //     onPress={() => {
    //       props.navigation.navigate('StoreOffers', {
    //         store_id: item.id
    //       })
    //     }}
    //   />
    // ))
  } else {
    let thisItem = props.item
    const tilePic = thisItem.image_path
      ? {uri: Config.apiUrl + thisItem.image_path}
      : Config.images.noFoodPic
    const logoPic = thisItem.logo_path
      ? {uri: Config.apiUrl + thisItem.logo_path}
      : Config.images.bowlIcon
    return (
      <TouchableOpacity
        onPress={() => {
          props.onPress()
        }}
        style={{
          flex: 1,
          height: 75,
          marginVertical: 5
        }}>
        <ImageBackground
          source={tilePic}
          defaultSource={Config.images.noFoodPic}
          // resizeMode="cover"
          style={{flex: 1, backgroundColor: 'black', borderRadius: 10}}
          imageStyle={{borderRadius: 10}}>
          <View
            style={{
              backgroundColor: '#00000050',
              width: '100%',
              height: '100%',
              borderRadius: 10,
              flexDirection: 'row'
            }}>
            <Image
              style={{
                height: '80%',
                width: undefined, // without undefined its not working
                marginHorizontal: 10,
                borderRadius: 1000,
                alignSelf: 'center',
                aspectRatio: 1
              }}
              source={logoPic}
              defaultSource={Config.images.bowlIcon}
              resizeMode={'contain'}
              resizeMethod={'scale'}
            />
            <View
              style={{
                flexDirection: 'column',
                flex: 1,
                justifyContent: 'space-evenly'
              }}>
              <DGText style={{color: Styles.colors.textWhiteCreamy}}>
                {thisItem.name}
              </DGText>
              {thisItem.numOffers > 0 ? (
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Clock
                    style={styles.tileStoreHoursIcon}
                    fill={Styles.colors.textWhiteCreamy}
                    height={scaledSize(14, {maxDiff: 1})}
                  />
                  <DGText style={styles.tileStoreHoursText}>
                    {thisItem.numOffers > 0 ? (
                      displayScheduledTime(
                        thisItem.open_hours,
                        Config,
                        thisItem.last_order_time
                      )
                    ) : (
                      <></>
                    )}
                  </DGText>
                  <KnifeSpoon fill={Styles.colors.textWhiteCreamy} />
                  <DGText style={{color: Styles.colors.textWhiteCreamy}}>
                    {thisItem.numOffers}
                  </DGText>
                </View>
              ) : (
                <DGText style={{color: Styles.colors.textWhiteCreamy}}>
                  {thisItem.numOffers}
                </DGText>
              )}

              <DGText style={{color: Styles.colors.textWhiteCreamy}}>
                asd
              </DGText>
            </View>
            <View>
              <Favorites
                style={{
                  // alignSelf: 'center',
                  marginTop: 'auto',
                  marginBottom: 'auto',
                  marginHorizontal: 10
                }}
                store={thisItem}
                onDraggableItem={true}
              />
            </View>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    )
  }
}
const styles = StyleSheet.create({
  tileStoreHoursIcon: {
    // marginRight: 2
    // marginLeft: 10
  },
  tileStoreHoursText: {
    fontSize: scaledSize(12, {maxDiff: 1}),
    color: Styles.colors.textWhiteCreamy
  }
})
export default DraggableItem
