/* eslint-disable import/extensions */
/* eslint-disable import/no-unresolved */
import * as React from 'react';
import {
  StyleSheet, View, ScrollView, Dimensions, Image, Text, Platform,
} from 'react-native';
import { StackActions, NavigationActions } from 'react-navigation';
import { toArray } from './utils/index'
import Config from './common/Config';
import Styles from './common/Styles';
import DGText from './common/DGText';

const { height } = Dimensions.get('window');
const slides = [
  {
    key: 'carouselOne',
    title: Config.i18n('slideOneTitle'),
    text: Config.i18n('slideOneText'),
    icon: Config.images.carouselIcon1,
  },
  {
    key: 'carouselTwo',
    title: Config.i18n('slideTwoTitle'),
    text: Config.i18n('slideTwoText'),
    icon: Config.images.carouselIcon2,
  },
  {
    key: 'carouselThree',
    title: Config.i18n('slideThreeTitle'),
    text: Config.i18n('slideThreeText'),
    icon: Config.images.carouselIcon3,
  },
  {
    key:'Just to improve transition',
    background: Styles.colors.backgroundWhite
  }
];
const { length } = slides;

const Carousel = props => {
  const scrollRef = React.useRef();
  const [currentIndex, setIndex] = React.useState(0);

  const setSelectedIndex = (event) => {
    const { contentOffset } = event.nativeEvent;
    const viewSize = event.nativeEvent.layoutMeasurement;

    // Divide the horizontal offset by the width of the view to see which page is visible
    const selectedIndex = Math.floor(contentOffset.x / viewSize.width);

    if (selectedIndex === length - 1) {
      const resetAction = StackActions.reset({ // Redirect to MainDrawer.
        index: 0,
        actions: [NavigationActions.navigate({ routeName: 'Login' })],
      });
      props.navigation.dispatch(resetAction);
    }else{
      setIndex(selectedIndex);
    }
  };

  return (
    <View style={{ height: '100%', width: '100%' }}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={setSelectedIndex}
        ref={scrollRef.current}
      >
        {slides.map((item) => (
          <View
            key={item.key}
            style={[
              styles.content, 
              { backgroundColor: item.background || styles.content.backgroundColor }
            ]}
          >
            <View style={styles.textContainer}>
              <Text style={styles.title}>
                {item.title}
              </Text>
              <DGText style={styles.text}>
                {item.text}
              </DGText>
            </View>

            <View style={styles.imageContainer}>
              <Image
                style={{ flex: 1 }}
                source={item.icon}
              />
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.circleContainer}>
        {toArray(slides.slice(0, length-1 )).map((item, i) => (
          <View
            key={item.key}
            style={[
              styles.circle,
              { opacity: i === currentIndex ?  1 : 0.5 },
            ]}
            active={i === currentIndex}
          />
        ))}
      </View>
    </View>
  );
};

export default Carousel;

const styles = StyleSheet.create({
  content: {
    height: '100%',
    backgroundColor: Styles.colors.carouselBackground,
    width: Dimensions.get('window').width,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    position: 'relative',
    alignItems: 'center',
  },
  title: {
    fontFamily: Platform.OS === 'android' ? 'sans-serif' : 'Helvetica',
    fontSize: height / 30,
    marginTop: height / 20,
    marginBottom: 10,
    // fontWeight: '500',
    color: Styles.colors.textWhite,
    textAlign: 'center',
  },
  text: {
    fontSize: height / 40,
    lineHeight: height / 25,
    color: Styles.colors.textWhite,
    textAlign: 'center',
    flex: 1,
  },
  imageContainer: {
    flex: 2,
    position: 'relative',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  circleContainer: {
    position: 'absolute',
    bottom: height * (2 / 3),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 20,
  },
  circle: {
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 5,
    backgroundColor: '#fff',
  },
  button: {
    position: 'relative',
    bottom: 30,
  },
});
