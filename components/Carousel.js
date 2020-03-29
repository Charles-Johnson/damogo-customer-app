import * as React from 'react'
import {
  StyleSheet,
  View,
  ScrollView,
  Dimensions,
  Image,
  Text,
  Platform
} from 'react-native'
import {StackActions, NavigationActions} from 'react-navigation'
import {toArray} from './utils/index'
import Config from './common/Config'
import Styles from './common/Styles'
import DGText from './common/DGText'
import {scaledSize} from './utils/sizeUtils'
console.log('height ', height)
const {height} = Dimensions.get('window')
const slides = [
  {
    key: 'carouselOne',
    title: Config.i18n('slideOneTitle'),
    text: Config.i18n('slideOneText'),
    icon: Config.images.carouselIcon1
  },
  {
    key: 'carouselTwo',
    title: Config.i18n('slideTwoTitle'),
    text: Config.i18n('slideTwoText'),
    icon: Config.images.carouselIcon2
  },
  {
    key: 'carouselThree',
    title: Config.i18n('slideThreeTitle'),
    text: Config.i18n('slideThreeText'),
    icon: Config.images.carouselIcon3
  },
  {
    key: 'Just to improve transition',
    background: Styles.colors.backgroundWhite
  }
]
const {length} = slides
console.log('height ', height)

const Carousel = props => {
  const scrollRef = React.useRef()
  const [currentIndex, setIndex] = React.useState(0)

  const setSelectedIndex = event => {
    const {contentOffset} = event.nativeEvent
    const viewSize = event.nativeEvent.layoutMeasurement

    // Divide the horizontal offset by the width of the view to see which page is visible
    const selectedIndex = Math.floor(contentOffset.x / viewSize.width)

    if (selectedIndex === length - 1) {
      const resetAction = StackActions.reset({
        // Redirect to MainDrawer.
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Login'})]
      })
      props.navigation.dispatch(resetAction)
    } else {
      setIndex(selectedIndex)
    }
  }

  return (
    <View style={{height: '100%', width: '100%'}}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={setSelectedIndex}
        ref={scrollRef.current}>
        {slides.map(item => (
          <View key={item.key} style={[styles.content]}>
            <View style={styles.imageContainer}>
              <Image style={{flex: 1, width: '100%'}} source={item.icon} />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <DGText style={styles.text}>{item.text}</DGText>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.circleContainer}>
        {toArray(slides.slice(0, length - 1)).map((item, i) => (
          <View
            key={item.key}
            style={i === currentIndex ? styles.activeCircle : styles.circle}
            active={i === currentIndex}
          />
        ))}
      </View>
    </View>
  )
}

export default Carousel

const styles = StyleSheet.create({
  content: {
    height: '100%',
    flex: 1,
    // backgroundColor: Styles.colors.carouselBackground,
    width: Dimensions.get('window').width
  },
  textContainer: {
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    flex: 1,
    alignItems: 'center'
  },
  title: {
    fontFamily: Platform.OS === 'android' ? 'sans-serif' : 'Helvetica',
    fontSize: scaledSize(25, {maxDiff: 5}),
    lineHeight: scaledSize(30, {maxDiff: 5}),
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 10,
    color: Styles.colors.medBlue3,
    textAlign: 'center'
  },
  text: {
    fontSize: scaledSize(18, {maxDiff: 3}),
    lineHeight: scaledSize(26, {maxDiff: 5}),
    color: Styles.colors.medBlue3,
    textAlign: 'center',
    flex: 1
  },
  imageContainer: {
    flex: 2,
    marginTop: 50,
    position: 'relative',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  circleContainer: {
    position: 'absolute',
    bottom: height > 600 ? scaledSize(50) : scaledSize(35),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%'
    // height: 20
  },
  circle: {
    width: scaledSize(10, {maxDiff: 2}),
    height: scaledSize(10, {maxDiff: 2}),
    borderRadius: scaledSize(5, {maxDiff: 1}),
    margin: scaledSize(5, {maxDiff: 1}),
    borderColor: Styles.colors.medBlue3,
    borderWidth: 1,
    backgroundColor: '#fff'
  },
  activeCircle: {
    width: scaledSize(11, {maxDiff: 2}),
    height: scaledSize(11, {maxDiff: 2}),
    borderRadius: scaledSize(5.5, {maxDiff: 1}),
    margin: scaledSize(5, {maxDiff: 1}),
    backgroundColor: Styles.colors.medBlue3
  },
  button: {
    position: 'relative',
    bottom: 30
  }
})
