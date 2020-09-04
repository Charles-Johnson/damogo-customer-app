import {ViewStyle, Dimensions, TextStyle} from 'react-native'
const {height} = Dimensions.get('window')
// External fonts object to be used inside the Styles class for other properties of the Styles class.
const fonts = {
  mainFontRegular: 'GibsonRegular',
  mainFontBold: 'GibsonSemibold',
  awesomeRegular: 'FontAwesome5FreeRegular',
  awesomeSolid: 'FontAwesome5FreeSolid',
  awesomeBrands: 'FontAwesome5BrandsRegular'
}

// External colors object to be used inside the Styles class for other properties of the Styles class.
const colors = {
  // Color palette from designer.
  lightBlue1: '#7bcaef',
  lightBlue2: '#44b2e8',
  pantone299c: '#00a3f4',
  medBlue1: '#0093d7',
  medBlue2: '#0075bf',
  darkBlue1: '#006db6',
  darkBlue2: '#032e47',
  brightRed: '#ff3434',
  white: '#ffffff',
  lightGrey: '#e8e5e5',
  lightGrey2: '#e8e8e8',
  lightGrey3: '#d8d8d8',
  midGrey: '#c4c4c4',
  midGrey3: '#a9a9a9',
  midGrey4: '#bbbbbb',
  midGrey5: '#aaaaaa',
  darkGrey: '#817d7d',
  midOrange: '#ffae38',

  // Basic common colors.
  bgBlue: '#0093d7',
  bgCreamyWhite: '#fafafa',
  separatorGrey: '#dbd6d1',
  disabledGrey: '#c4c4c4',
  disabledGreyClose: '#e8e5e5',
  enabledBlue: '#0075bf',
  enabledBlueClose: '#032e47',

  // text
  textBlue: '#0093d7',
  textRed: '#ff2e50',
  textGrey: '#777777',
  textDark: '#2f2f2f',
  textCreamyWhite: '#fafafa',

  //text input
  textInputBorder: '#c4c4c4',
  textInputPlaceholder: '#a9a9a9',

  carouselBackground: '#15b9ff',
  pricesColor: '#ff3434',
  circle: '#d8f3ff'
}

// Shared styles.
class Styles {
  // Most of the fonts used in the UI.
  // Try to use these fonts for all screens, so that the fonts across screens can be consistent and updated together.
  fonts = {
    ...fonts // Repeated in the exported class object for access by other components.
  }

  // Most of the colors used in the UI.
  // Try to use these colors for all screens, so that the colors across screens can be consistent and updated together.
  colors = {
    ...colors, // Repeated in the exported class object for access by other components.
    text: {
      buttonTextColor: colors.white,
      midGreyText: colors.midGrey5
    },
    background: {
      buttonBackground: colors.bgBlue,
      lightGreyBG: colors.lightGrey3
    },
    icons: {
      activeIcon: '#15b9ff',
      inActiveIcon: '#aaaaaa',
      inActiveIconLighter: '#bbbbbb'
    }
  }

  common = {
    mainContainer: {
      flex: 1,
      alignItems: 'center',
      backgroundColor: colors.bgCreamyWhite,
      width: '100%'
    } as ViewStyle,
    mainBody: {
      paddingBottom: 20,
      flex: 1,
      justifyContent: 'flex-start',
      alignItems: 'center',
      width: '100%'
    } as ViewStyle,
    itemPic: {
      height: 65,
      width: 100,
      alignSelf: 'center'
    } as ViewStyle,
    innerContentWidth: '90%',
    mainTitle: {
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      width: '80%',
      fontSize: height / 30,
      lineHeight: height / 20,
      fontWeight: 'bold'
    } as TextStyle,
    subTitle: {
      fontWeight: 'normal',
      fontSize: 15,
      color: colors.textGrey,
      paddingBottom: height / 20
    } as TextStyle,
    dropShadow: {
      // For Android.
      elevation: 20,
      borderTopWidth: 0, // Sometimes the drop shadow doesn't show unless there's a border.

      // For iOS.
      shadowOffset: {width: 10, height: 10},
      shadowColor: 'grey',
      shadowOpacity: 0.5,
      shadowRadius: 10
    },
    dropShadowShallow: {
      // For Android.
      elevation: 5,
      borderTopWidth: 0, // Sometimes the drop shadow doesn't show unless there's a border.

      // For iOS.
      shadowOffset: {width: 1, height: 1},
      shadowColor: 'grey',
      shadowOpacity: 0.5,
      backgroundColor: 'white',
      shadowRadius: 3
    }
  }
}

export default new Styles()
