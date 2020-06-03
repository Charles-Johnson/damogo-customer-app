import React from 'react'
import {View, StyleSheet, FlatList, Image} from 'react-native'
import {TouchableOpacity} from 'react-native-gesture-handler'
import {StackNavigationProp} from '@react-navigation/stack'

import {MainStackParamList} from 'src/navigation'
import {SafeAreaView} from 'react-native-safe-area-context'

import Config from '../../config/Config'
import Styles from '../../config/Styles'

import DGHomeScreenMessage from 'src/components/DGHomeScreenMessage'
import DGCard from 'src/components/DGCard'
import DGText from 'src/components/DGText'
import DGNews from 'src/components/DGNews'
import Bell from '../../../assets/svgs/bell.svg'
import Forum from '../../../assets/svgs/forum.svg'

type HomeScreenNavProp = StackNavigationProp<MainStackParamList, 'HomeScreen'>

type Props = {
  navigation: HomeScreenNavProp
}

const dummyData = [
  {
    id: 1,
    title: 'DamoGo, Startup Korea Karya Indonesia',
    image: require('../../../assets/images/dummyNews.png'),
    description:
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nulla provident nihil sed quod.'
  },
  {
    id: 2,
    title: 'DamoGo, Indonesia Startup Korea Karya',
    image: require('../../../assets/images/dummyNews.png'),
    description:
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nulla provident nihil sed quod.'
  },
  {
    id: 3,
    title: 'DamoGo, Startup Indonesia Korea Karya',
    image: require('../../../assets/images/dummyNews.png'),
    description:
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nulla provident nihil sed quod.'
  }
]

export default (props: Props) => {
  // const {height, width} = Dimensions.get('window')

  const profilePic = Config.images.profilePic
  const b2cPic = Config.images.b2cPic
  const c2cPic = Config.images.c2cPic

  return (
    <SafeAreaView style={styles.container}>
      <DGCard>
        <View style={styles.topPart}>
          <View style={styles.textContainer}>
            <DGText style={styles.textTitle}>Mulai rescue!</DGText>
            <DGText style={styles.textContent}>
              Pilihlah salah satu layanan yang terdapat di DamoGO
            </DGText>
          </View>
          <View style={styles.rightTop}>
            <Bell style={styles.bell} />
            <Image style={styles.profilePic} source={profilePic} />
          </View>
        </View>

        <TouchableOpacity
        // onPress={() => {
        //   props.navigation.navigate('DamogoPlusNav')
        // }}
        >
          <DGHomeScreenMessage
            image={c2cPic}
            damogoPlus={true}
            style={styles.damogoPlus}
            description={Config.i18n('damogoPlusDescription')}
          />
        </TouchableOpacity>

        <TouchableOpacity
        // onPress={() => {
        //   props.navigation.navigate('DamogoNav')
        // }}
        >
          <DGHomeScreenMessage
            image={b2cPic}
            damogoPlus={false}
            style={styles.damogo}
            description={Config.i18n('damogoDescription')}
          />
        </TouchableOpacity>
      </DGCard>

      <DGCard>
        <TouchableOpacity>
          <View style={styles.buttonContainer}>
            <View style={styles.buttonLeft}>
              <Forum style={styles.forum} />
              <DGText style={styles.buttonLeftText}>DamoGO Forum</DGText>
            </View>
            <View style={styles.buttonRight}>
              <DGText style={styles.buttonRightText}>Masuk</DGText>
            </View>
          </View>
        </TouchableOpacity>
      </DGCard>

      <DGCard>
        <View style={styles.newsContainer}>
          <DGText style={styles.title}>DamoGO News</DGText>
          <FlatList
            horizontal
            data={dummyData}
            renderItem={({item}) => (
              <View style={styles.news}>
                <DGNews
                  title={item.title}
                  description={item.description}
                  image={item.image}
                />
              </View>
            )}
          />
        </View>
      </DGCard>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Styles.colors.lightGrey
  },
  topPart: {
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'space-between',
    width: '95%'
  },
  rightTop: {
    flex: 1,
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'space-around'
  },
  bell: {
    alignSelf: 'center'
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 50 / 2
  },
  textContainer: {
    width: '70%',
    paddingTop: 10
  },
  textTitle: {
    fontSize: 28,
    fontWeight: 'bold'
  },
  textContent: {
    fontSize: 18,
    fontWeight: '300',
    color: Styles.colors.textGrey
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
    height: 50,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    alignItems: 'center'
  },
  buttonLeftText: {
    color: Styles.colors.carouselBackground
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
    color: Styles.colors.backgroundWhite
  },
  // News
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
