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
import {toArray} from 'src/utils'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import DGText from 'src/components/DGText'
import Carousel1 from 'assets/svgs/carousel1.svg'
import Carousel2 from 'assets/svgs/carousel2.svg'
import Carousel3 from 'assets/svgs/carousel3.svg'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'

import ArrowRight from '../../../assets/svgs/more-than.svg'
import ArrowLeft from '../../../assets/svgs/less-than.svg'

const {height, width} = Dimensions.get('window')

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'Carousel'>
}

const Carousel = (props: Props) => {
  const scrollRef = React.useRef() as React.MutableRefObject<ScrollView>
  const [currentIndex, setIndex] = React.useState<number>(0)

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

  const setSelectedIndex = (event: any) => {
    const {contentOffset} = event.nativeEvent
    const viewSize = event.nativeEvent.layoutMeasurement

    // Divide the horizontal offset by the width of the view to see which page is visible
    const selectedIndex = Math.floor(contentOffset.x / viewSize.width)
    setIndex(selectedIndex)
  }
  const onDone = () => {
    props.navigation.navigate('Login')
  }

  const scrollRight = () => {
    if (currentIndex === 0) {
      scrollRef.current.scrollTo({x: width})
    } else {
      scrollRef.current.scrollTo({x: width * 2})
    }
  }

  const scrollLeft = () => {
    // if (currentIndex === 1) {
    //   scrollRef.current.scrollTo({x: -1 * width})
    // } else {
    //   scrollRef.current.scrollTo({x: -1})
    // }
    scrollRef.current.scrollTo({x: -1})
  }

  return (
    <View style={{height: '100%', width: '100%'}}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={{backgroundColor: 'white'}}
        onMomentumScrollEnd={setSelectedIndex}
        ref={scrollRef}>
        {slides.map(({Icon, ...rest}) => {
          const subtitleArray = rest.text.split('_')
          return (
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
                <Text style={styles.text}>
                  {subtitleArray.map(section => {
                    const [text, color] = section.split('=')
                    return (
                      <DGText
                        style={{
                          color: color && Styles.colors.carouselBackground
                        }}>
                        {text}
                      </DGText>
                    )
                  })}
                </Text>
              </View>
            </View>
          )
        })}
      </ScrollView>
      <>
        <View style={styles.circleContainer}>
          {toArray(slides.slice(0, length)).map((item, i) => (
            <View
              key={item.key}
              style={i === currentIndex ? styles.activeCircle : styles.circle}
              // active={i === currentIndex}
            />
          ))}
        </View>
        {currentIndex <= 1 && (
          <>
            <View style={styles.doneBtnWrapper}>
              <TouchableOpacity onPress={scrollRight} style={styles.doneBtn}>
                <ArrowRight />
              </TouchableOpacity>
            </View>
            <View style={[styles.doneBtnWrapper, styles.arrowLeft]}>
              <TouchableOpacity onPress={scrollLeft} style={styles.doneBtn}>
                <ArrowLeft />
              </TouchableOpacity>
            </View>
          </>
        )}
        {currentIndex === length - 1 && (
          <>
            <View style={styles.doneBtnWrapper}>
              <TouchableOpacity onPress={onDone} style={styles.doneBtn}>
                <DGText style={styles.doneBtnText}>
                  {Config.i18n('slideDone')}
                </DGText>
              </TouchableOpacity>
            </View>
            <View style={[styles.doneBtnWrapper, styles.arrowLeft]}>
              <TouchableOpacity onPress={scrollLeft} style={styles.doneBtn}>
                <ArrowLeft />
              </TouchableOpacity>
            </View>
          </>
        )}
      </>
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
    // bottom: height > 600 ? scaledSize(125) : scaledSize(106),
    top: height / 1.425,
    flex: 1,
    alignItems: 'center'
  },
  title: {
    fontFamily: Platform.OS === 'android' ? 'sans-serif' : 'Helvetica',
    fontSize: scaledSize(25, {maxDiff: 10}),
    lineHeight: scaledSize(30, {maxDiff: 10}),
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: scaledSize(25),
    textAlign: 'center'
  },
  text: {
    width: '90%',
    color: Styles.colors.midGrey5,
    lineHeight: scaledSize(24),
    fontWeight: 'normal',
    fontSize: scaledSize(18, {minSize: 12}),
    textAlign: 'center'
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
  arrowLeft: {
    left: height > 600 ? scaledSize(22.5) : scaledSize(15),
    right: undefined,
    color: Styles.colors.circle
  },
  doneBtnWrapper: {
    position: 'absolute',
    bottom: height > 600 ? scaledSize(45) : scaledSize(30),
    right: height > 600 ? scaledSize(22.5) : scaledSize(15)
  },
  doneBtn: {
    height: scaledSize(35),
    lineHeight: scaledSize(35)
  },
  doneBtnText: {
    fontSize: scaledSize(16),
    color: Styles.colors.carouselBackground,
    lineHeight: scaledSize(35)
  },
  circle: {
    width: scaledSize(10, {maxDiff: 2}),
    height: scaledSize(10, {maxDiff: 2}),
    borderRadius: scaledSize(5, {maxDiff: 1}),
    margin: scaledSize(5, {maxDiff: 1}),
    backgroundColor: Styles.colors.circle
  },
  activeCircle: {
    width: scaledSize(11, {maxDiff: 2}),
    height: scaledSize(11, {maxDiff: 2}),
    borderRadius: scaledSize(5.5, {maxDiff: 1}),
    margin: scaledSize(5, {maxDiff: 1}),
    backgroundColor: Styles.colors.carouselBackground
  },
  button: {
    position: 'relative',
    bottom: 30
  }
})
