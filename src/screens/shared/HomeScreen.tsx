import React from 'react'
import {View, StyleSheet, FlatList, Image} from 'react-native'
import {TouchableOpacity, ScrollView} from 'react-native-gesture-handler'
import {StackNavigationProp} from '@react-navigation/stack'

import {MainStackParamList} from 'src/navigation'
import {useSafeArea} from 'react-native-safe-area-context'

import Config from '../../config/Config'
import Styles from '../../config/Styles'

import DGHomeScreenMessage from 'src/components/DGHomeScreenMessage'
import DGCard from 'src/components/DGCard'
import DGText from 'src/components/DGText'
import DGNews from 'src/components/DGNews'
import Bell from '../../../assets/svgs/bell.svg'
import NewForum from '../../../assets/svgs/new-forum.svg'
import {ComingSoon} from 'src/components/DGComingSoon'

type HomeScreenNavProp = StackNavigationProp<MainStackParamList, 'HomeScreen'>

type Props = {
  navigation: HomeScreenNavProp
}

const dummyData = [
  {
    id: '1',
    title: 'Top 10 Social Impact Startups in Korea',
    image: require('../../../assets/images/noFoodPic.png'),
    description:
      'Korean social impact startup DamoGO is looking to make a difference in the food waste problem...'
  },
  {
    id: '2',
    title: 'Making sustainable eating easy with DamoGO',
    image: require('../../../assets/images/noFoodPic.png'),
    description: 'DamoGO has seen the potential to do good in the community...'
  },
  {
    id: '3',
    title: 'DamoGo, Startup Indonesia Korea Karya',
    image: require('../../../assets/images/noFoodPic.png'),
    description:
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nulla provident nihil sed quod.'
  }
]

export default (props: Props) => {
  const bowlIcon = Config.images.profilePlaceHolder
  const b2cPic = Config.images.b2cPic
  const c2cPic = Config.images.c2cPic

  const {top: paddingTop, bottom: paddingBottom} = useSafeArea()
  return (
    <>
      <View
        style={{
          paddingTop,
          backgroundColor: Styles.colors.backgroundWhite
        }}
      />
      <ScrollView
        style={styles.container}
        bounces={false}
        showsVerticalScrollIndicator={false}>
        <DGCard style={styles.card}>
          <View style={styles.topPart}>
            <View style={styles.textContainer}>
              <DGText style={styles.textTitle}>
                {Config.i18n('HomeScreenTitle')}
              </DGText>
              <DGText style={styles.textContent}>
                {Config.i18n('HomeScreenSubTitle')}
              </DGText>
            </View>
            <View style={styles.rightTop}>
              <TouchableOpacity
                style={{aspectRatio: 1}}
                onPress={() => {
                  props.navigation.navigate('LinkPhone')
                }}>
                <Bell />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  props.navigation.navigate('SideDrawer')
                }}>
                <Image
                  style={styles.bowlIcon}
                  source={bowlIcon}
                  resizeMode={'contain'}
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => {
              props.navigation.navigate('DamogoPlusNav')
            }}
            disabled={
              !(
                Config.localConfig.damogoFriends &&
                Config.remoteConfig.damogoFriends
              )
            }>
            <DGHomeScreenMessage
              image={c2cPic}
              damogoPlus={true}
              activeFeature={
                Config.localConfig.damogoFriends &&
                Config.remoteConfig.damogoFriends
              }
              style={styles.damogoPlus}
              description={Config.i18n('damogoPlusDescription')}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              props.navigation.navigate('DamogoNav')
            }}>
            <DGHomeScreenMessage
              image={b2cPic}
              damogoPlus={false}
              activeFeature={true}
              style={styles.damogo}
              description={Config.i18n('damogoDescription')}
            />
          </TouchableOpacity>
        </DGCard>

        <DGCard>
          <TouchableOpacity
            disabled={
              !(
                Config.localConfig.damogoForum &&
                Config.remoteConfig.damogoForum
              )
            }>
            <View style={styles.buttonContainer}>
              <View style={styles.buttonLeft}>
                <NewForum style={styles.forum} />
                <DGText style={styles.buttonLeftText}>
                  {Config.i18n('HomeScreenForum')}
                </DGText>
              </View>
              <View style={styles.buttonRight}>
                <DGText style={styles.buttonRightText}>
                  {Config.i18n('loginTitle')}
                </DGText>
              </View>
              {Config.localConfig.damogoForum &&
              Config.remoteConfig.damogoForum ? null : (
                <ComingSoon />
              )}
            </View>
          </TouchableOpacity>
        </DGCard>

        <DGCard>
          <View style={styles.newsContainer}>
            <DGText style={styles.title}>
              {Config.i18n('HomeScreenNews')}
            </DGText>
            <FlatList
              horizontal
              data={dummyData}
              renderItem={({item}) => (
                <TouchableOpacity style={styles.news}>
                  <DGNews
                    title={item.title}
                    description={item.description}
                    image={item.image}
                  />
                </TouchableOpacity>
              )}
            />
            {Config.localConfig.damogoNews &&
            Config.remoteConfig.damogoNews ? null : (
              <ComingSoon />
            )}
          </View>
        </DGCard>
      </ScrollView>
      <View
        style={{
          paddingBottom,
          backgroundColor: Styles.colors.backgroundWhite
        }}
      />
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Styles.colors.lightGrey
  },
  card: {
    paddingBottom: 25
  },
  topPart: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginLeft: 10,
    paddingBottom: 25,
    paddingTop: 10
  },
  rightTop: {
    width: 110,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 30,
    marginLeft: 20
  },
  bowlIcon: {
    width: 35,
    height: 35,
    borderRadius: 20
  },
  textContainer: {
    flex: 1
  },
  textTitle: {
    fontSize: 28,
    fontWeight: '500',
    marginBottom: 5
  },
  textContent: {
    fontSize: 18,
    fontWeight: '300',
    color: Styles.colors.textGrey,
    lineHeight: 24
  },
  // Damogo
  damogoPlus: {
    backgroundColor: Styles.colors.pantone299c
  },
  damogo: {
    backgroundColor: Styles.colors.backgroundOrange
  },
  // Button
  buttonContainer: {
    marginVertical: 15,
    justifyContent: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    borderRadius: 10,
    width: '95%',
    borderWidth: 1,
    borderColor: Styles.colors.carouselBackground
  },
  buttonLeft: {
    flex: 2,
    height: 50,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    alignItems: 'center'
  },
  buttonLeftText: {
    color: Styles.colors.carouselBackground,
    fontWeight: '500'
  },
  buttonRight: {
    flex: 1,
    height: 50,
    backgroundColor: Styles.colors.carouselBackground,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  forum: {
    marginHorizontal: 15
  },
  buttonRightText: {
    color: Styles.colors.backgroundWhite,
    fontWeight: '500'
  },
  /// News
  newsContainer: {
    margin: 10
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 24,
    paddingBottom: 10
  },
  news: {
    height: 233,
    width: 350,
    marginBottom: 10,
    shadowColor: Styles.colors.darkGrey,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 5
  }
})
