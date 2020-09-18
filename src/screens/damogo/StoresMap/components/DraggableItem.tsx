import React from 'react'
import {Image, ImageBackground} from 'react-native'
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
interface iProps {
  item: Pin
  onPress: () => void
}
const DraggableItem = (props: iProps) => {
  console.log('DraggableItem', props)
  let thisItem = props.item.properties.item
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
        source={
          thisItem.image_path
            ? {uri: Config.apiUrl + thisItem.image_path}
            : Config.images.noFoodPic
        }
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
              marginHorizontal: 10,
              alignSelf: 'center'
            }}
            source={
              thisItem.image_path
                ? {uri: Config.apiUrl + thisItem.logo_path}
                : Config.images.bowlIcon
            }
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
            <DGText>asd</DGText>
            <DGText>asd</DGText>
            <DGText>asd</DGText>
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

export default DraggableItem
