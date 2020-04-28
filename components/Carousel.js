import * as React from 'react'
import {
  StyleSheet,
  View,
  ScrollView,
  Dimensions,
  Text,
  Platform,
  TouchableOpacity
} from 'react-native'
import {StackActions, NavigationActions} from 'react-navigation'
import {toArray} from './utils/index'
import Config from './common/Config'
import Styles from './common/Styles'
import {scaledSize} from './damogo-ui/sizeUtils'
import Carousel1 from '../assets/svgs/carousel1.svg'
import Carousel2 from '../assets/svgs/carousel2.svg'
import Carousel3 from '../assets/svgs/carousel3.svg'
import DGText from './common/DGText'

const {height, width} = Dimensions.get('window')
const ratio = height > width ? height / width : width / height
const maxLength = height > width ? height : width

const Carousel = props => {
  const scrollRef = React.useRef()
  const [currentIndex, setIndex] = React.useState(0)

  const slides = [
    {
      key: 'carouselOne',
      title: Config.i18n('slideTwoTitle'),
      text: Config.i18n('slideTwoText'),
      Icon: Carousel1
      // icon: Config.images.carouselIcon1
    },
    {
      key: 'carouselTwo',
      title: Config.i18n('slideThreeTitle'),
      text: Config.i18n('slideThreeText'),
      Icon: Carousel2
      // icon: Config.images.carouselIcon2
    },
    {
      key: 'carouselThree',
      title: Config.i18n('slideOneTitle'),
      text: Config.i18n('slideOneText'),
      Icon: Carousel3
      // icon: Config.images.carouselIcon3
    }
  ]
  const {length} = slides

  const setSelectedIndex = event => {
    const {contentOffset} = event.nativeEvent
    const viewSize = event.nativeEvent.layoutMeasurement

    // Divide the horizontal offset by the width of the view to see which page is visible
    const selectedIndex = Math.floor(contentOffset.x / viewSize.width)
    setIndex(selectedIndex)
  }
  const onDone = () => {
    const resetAction = StackActions.reset({
      // Redirect to MainDrawer.
      index: 0,
      actions: [NavigationActions.navigate({routeName: 'Login'})]
    })
    props.navigation.dispatch(resetAction)
  }
  return (
    <View style={{height: '100%', width: '100%'}}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={{backgroundColor: 'white'}}
        onMomentumScrollEnd={setSelectedIndex}
        ref={scrollRef.current}>
        {slides.map(({Icon, ...rest}) => (
          <View key={rest.key} style={[styles.content]}>
            <View style={styles.imageContainer}>
              <Icon
                style={styles.imageIcon}
                height="100%"
                width="100%"
                preserveAspectRatio="none"
              />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.title}>{rest.title}</Text>
              <DGText style={styles.text}>{rest.text}</DGText>
            </View>
          </View>
        ))}
      </ScrollView>
      {currentIndex === length - 1 ? (
        <View style={styles.doneBtnWrapper}>
          <TouchableOpacity onPress={onDone} style={styles.doneBtn}>
            <DGText style={styles.doneBtnText}>
              {Config.i18n('slideDone')}
            </DGText>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.circleContainer}>
          {toArray(slides.slice(0, length)).map((item, i) => (
            <View
              key={item.key}
              style={i === currentIndex ? styles.activeCircle : styles.circle}
              active={i === currentIndex}
            />
          ))}
        </View>
      )}
    </View>
  )
}

export default Carousel

const styles = StyleSheet.create({
  content: {
    height: '100%',
    flex: 1,
    width: Dimensions.get('window').width
  },
  textContainer: {
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    width: '100%',
    position: 'absolute',
    bottom: height > 600 ? scaledSize(100) : scaledSize(85),
    flex: 1,
    alignItems: 'center'
  },
  title: {
    fontFamily: Platform.OS === 'android' ? 'sans-serif' : 'Helvetica',
    fontSize: scaledSize(25, {maxDiff: 10}),
    lineHeight: scaledSize(30, {maxDiff: 10}),
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 10,
    color: Styles.colors.medBlue1,
    textAlign: 'center'
  },
  text: {
    fontSize: scaledSize(16, {maxDiff: 4}),
    lineHeight: scaledSize(26, {maxDiff: 8}),
    color: Styles.colors.medBlue1,
    textAlign: 'center',
    flex: 1
  },
  imageContainer: {
    flex: 1,
    // aspectRatio: 1,
    position: 'relative',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  imageIcon: {
    // marginTop: ratio > 2 ? scaledSize((ratio * maxLength) / 25) : 0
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
  doneBtnWrapper: {
    position: 'absolute',
    bottom: height > 600 ? scaledSize(45) : scaledSize(30),
    width: '100%',
    alignItems: 'center'
  },
  doneBtn: {
    backgroundColor: Styles.colors.medBlue1,
    borderRadius: scaledSize(8),
    paddingHorizontal: scaledSize(30),
    minWidth: scaledSize(150),
    height: scaledSize(35),
    lineHeight: scaledSize(35)
  },
  doneBtnText: {
    fontSize: scaledSize(16),
    color: '#fff',
    textAlign: 'center',
    lineHeight: scaledSize(35)
  },
  circle: {
    width: scaledSize(10, {maxDiff: 2}),
    height: scaledSize(10, {maxDiff: 2}),
    borderRadius: scaledSize(5, {maxDiff: 1}),
    margin: scaledSize(5, {maxDiff: 1}),
    borderColor: Styles.colors.medBlue1,
    borderWidth: 1,
    backgroundColor: '#fff'
  },
  activeCircle: {
    width: scaledSize(11, {maxDiff: 2}),
    height: scaledSize(11, {maxDiff: 2}),
    borderRadius: scaledSize(5.5, {maxDiff: 1}),
    margin: scaledSize(5, {maxDiff: 1}),
    backgroundColor: Styles.colors.medBlue1
  },
  button: {
    position: 'relative',
    bottom: 30
  }
})
