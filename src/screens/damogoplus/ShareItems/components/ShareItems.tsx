import React from 'react'
import {View, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'
import MainHeader from 'src/components/MainHeader'
import Config from 'src/config/Config'
import SearchIcon from 'src/components/svg/SearchIcon'

const ShareItems = ({navigation}: any) => {
  return (
    <View>
      <DGText style={styles.text}>Share Items Screen</DGText>
      <MainHeader
        goBack={() => navigation.navigate('HomeScreen')}
        leftIcon={<SearchIcon fill="#FFF" width="20" height="20" />}
        innerContentWidth={'92%'}
        onChangeText={() => {}}
        onEndEditing={() => {}}
        inputValue={Config.filterSearch}
        containerStyle={{paddingBottom: 10}}
      />
    </View>
  )
}

export default ShareItems
const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    marginTop: 70
  }
})
