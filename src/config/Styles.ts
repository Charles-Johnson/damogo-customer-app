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
  // Color palette
  white: '#ffffff',
  whiteCreamy: '#fafafa',

  lightSkyBlue: '#d8f3ff',
  pantone299c: '#00a3f4',
  blueLight1: '#7bcaef',
  blueLight2: '#44b2e8',
  blueMedMain: '#0093d7',
  blueMed2: '#0075bf',
  blueMed3: '#15b9ff',
  blueDark1: '#006db6',
  blueDark2: '#032e47',

  greyLight1: '#e8e5e5',
  greyLight2: '#e8e8e8',
  greyLight3: '#d8d8d8',
  greyLight4: '#dbd6d1',
  greyMed1: '#c4c4c4',
  greyMed2: '#a9a9a9',
  greyMed3: '#bbbbbb',
  greyMed4: '#aaaaaa',
  greyDark1: '#817d7d',
  greyDark2: '#777777',

  redYellowOrange: '#ffae38',
  redOrangeBright: '#ff3434',
  redSharp: '#ff2e50',
  dark: '#2f2f2f'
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
    iconInactive: colors.greyMed4,
    iconInactiveLight: colors.greyMed3,
    iconActive: colors.blueMed3,

    bgCreamyWhite: colors.whiteCreamy,
    bgLightGrey: colors.greyLight3,

    // text
    textBlue: colors.blueMedMain,
    textMedGrey: colors.greyMed4,
    textWhiteCreamy: colors.whiteCreamy,
    textRed: colors.redSharp,
    textGrey: colors.greyDark2,
    textDark: colors.dark,

    //text input
    textInputBorder: colors.greyMed1,

    disabledGrey: colors.greyMed1,
    disabledGreyClose: colors.greyLight1,
    enabledBlue: colors.blueMed2,
    enabledBlueClose: colors.blueDark2,
    separatorGrey: colors.greyLight4,
    carouselBackground: colors.blueMed3,
    pricesColor: colors.redOrangeBright,
    circle: colors.lightSkyBlue,

    //rgba
    profileOverlay: 'rgba(0, 147, 215, 0.75)',
    whiteOverlay: 'rgba(250, 250, 250, 0.75)'
  }

  common = {
    mainContainer: {
      flex: 1,
      alignItems: 'center',
      backgroundColor: colors.whiteCreamy,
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
      color: colors.greyDark2,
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
