import React from 'react'
import {View, StyleSheet, Dimensions, Text} from 'react-native'
import DGText from 'src/components/DGText'
import HomeNavHeader from '/components/HomeNavHeader'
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

const {height, width} = Dimensions.get('window')

const DGPMapScreen = props => {
  return (
    <View style={{flex: 1, backgroundColor: 'grey'}}>
      <View>
        {/* <HomeNavHeader containerStyle={{paddingVertical: 0}} /> */}
        <HomeNavHeader
          // containerStyle={{
          //   backgroundColor: Styles.colors.backgroundWhite
          // }}
          leftIcon={
            <TouchableOpacity onPress={() => props.navigation.goBack()}>
              <BackIcon />
            </TouchableOpacity>
          }
          title={Config.i18n('damogoPlusMapTitle')}
          isWhiteBg={true}
          titleStyle={{fontWeight: 'bold', fontSize: 24, lineHeight: 28}}
        />
      </View>
      <View style={styles.locationButton}>
        <LocateMe style={{position: 'absolute', left: 0}} />
        <DGText
          style={{
            fontSize: 15,
            lineHeight: 24,
            color: Styles.colors.carouselBackground
          }}>
          {Config.i18n('locateMe')}{' '}
        </DGText>
      </View>
      <View style={styles.bottom}>
        <View
          style={{
            flexDirection: 'row',
            width: width / 3,
            justifyContent: 'center',
            alignItems: 'center'
          }}>
          <CurrentLocation />
          <DGText
            style={{
              textAlign: 'center',
              paddingLeft: scaledSize(5.5),
              lineHeight: 24,
              fontSize: 15
            }}>
            {Config.i18n('currentLocation')}
          </DGText>
        </View>
        <DGText style={{fontWeight: 'bold', fontSize: 15, lineHeight: 24}}>
          Kec. Mertoyudan, Magelang
        </DGText>
        <DGTextInput
          // iconWrapperStyle={{
          //   alignItems: 'center',
          //   justifyContent: 'center'
          // }}
          iconWrapperStyle={{paddingTop: 3}} // IDK why extra bottom padding
          icon={<SearchIcon />}
          styleWrapper={{width: '90%', borderRadius: 3}}
        />

        <DGButton style={{width: '90%', borderRadius: 3}}>
          <DGText style={{color: 'white'}}>Simpan</DGText>
        </DGButton>
      </View>
    </View>
  )
}

export default DGPMapScreen

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    marginTop: 70
  },
  bottom: {
    position: 'absolute',
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    height: height / 4,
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
    bottom: height / 4 + 15,
    height: 32,
    width: width / 2.26,
    borderRadius: width / 4.52,
    backgroundColor: Styles.colors.backgroundWhite
  }
})
