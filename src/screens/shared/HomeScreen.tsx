import React from 'react'
import {View, StyleSheet, FlatList, Image} from 'react-native'
import {TouchableOpacity, ScrollView} from 'react-native-gesture-handler'

import {MainStackScreenProps} from 'src/navigation'
import {useSafeArea} from 'react-native-safe-area-context'

import DGHomeScreenMessage from 'src/components/DGHomeScreenMessage'
import DGCard from 'src/components/DGCard'
import DGText from 'src/components/DGText'
import DGNews from 'src/components/DGNews'
import Bell from 'assets/svgs/bell.svg'
import NewForum from 'assets/svgs/new-forum.svg'
import {ComingSoon} from 'src/components/DGComingSoon'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import {scaledSize} from 'src/damogo-ui/sizeUtils'

type Props = MainStackScreenProps<'HomeScreen'>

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
  const profilePlaceHolder = Config.images.profilePlaceHolder
  const b2cPic = Config.images.b2cPic
  const c2cPic = Config.images.c2cPic

  const {top: paddingTop, bottom: paddingBottom} = useSafeArea()
  return (
    <>
      <View
        style={{
          paddingTop,
          backgroundColor: Styles.colors.bgCreamyWhite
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
              <TouchableOpacity style={{aspectRatio: 1}}>
                <Bell width={scaledSize(20)} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  props.navigation.navigate('SideDrawer')
                }}>
                <Image
                  style={styles.bowlIcon}
                  source={profilePlaceHolder}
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
              props.navigation.navigate('DamogoNav', {screen: 'AllStoresList'})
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
          backgroundColor: Styles.colors.bgCreamyWhite
        }}
      />
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Styles.colors.greyLight1
  },
  card: {
    paddingBottom: 15
  },
  topPart: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginLeft: 10,
    paddingBottom: 15,
    paddingTop: 10
  },
  rightTop: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 30,
    marginLeft: 20
  },
  bowlIcon: {
    width: scaledSize(40),
    height: scaledSize(40),
    borderRadius: 20
  },
  textContainer: {
    flex: 5
  },
  textTitle: {
    fontSize: scaledSize(28),
    fontWeight: '500',
    marginBottom: 5
  },
  textContent: {
    fontSize: scaledSize(18),
    fontWeight: '300',
    color: Styles.colors.textGrey,
    lineHeight: 24
  },
  // Damogo
  damogoPlus: {
    backgroundColor: Styles.colors.pantone299c
  },
  damogo: {
    backgroundColor: Styles.colors.redYellowOrange
  },
  // Button
  buttonContainer: {
    marginVertical: 10,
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
    height: scaledSize(50, {minSize: 40}),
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
    height: scaledSize(50, {minSize: 40}),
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
    color: Styles.colors.bgCreamyWhite,
    fontWeight: '500'
  },
  /// News
  newsContainer: {
    margin: 10
  },
  title: {
    fontWeight: 'bold',
    fontSize: scaledSize(18),
    lineHeight: 24,
    paddingBottom: 10
  },
  news: {
    height: 233,
    width: 350,
    marginBottom: 10,
    shadowColor: Styles.colors.greyDark1,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 5
  }
})
