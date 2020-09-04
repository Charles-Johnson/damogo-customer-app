import {ViewStyle, Dimensions} from 'react-native'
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
  greyBlue: '#748b9b',
  brightRed: '#ff3434',
  brightWhite1: '#ffffff',
  brightWhite2: '#fafafa',
  lightGrey: '#e8e5e5',
  lightGrey2: '#e8e8e8',
  lightGrey3: '#d8d8d8',
  midGrey1: '#dbd6d1',
  midGrey2: '#c4c4c4',
  midGrey3: '#a9a9a9',
  midGrey4: '#bbbbbb',
  midGrey5: '#aaaaaa',
  darkGrey: '#817d7d',
  midOrange: '#ffae38',

  // Basic common colors.
  backgroundOrange: '#ffae38',
  backgroundBlue: '#0093d7',
  backgroundWhite: '#fafafa',
  textBlue: '#0093d7',
  textRed: '#ff2e50',
  textGrey: '#777777',
  textDark: '#2f2f2f',
  textWhite: '#fafafa',
  separatorGrey: '#dbd6d1',
  disabledGrey: '#c4c4c4',
  disabledGreyClose: '#e8e5e5',
  enabledBlue: '#0075bf',
  enabledBlueClose: '#032e47',
  textInputBackground: '#fafafa',
  textInputBorder: '#c4c4c4',
  textInputPlaceholder: '#a9a9a9',
  textInputInvalid: '#ff3434',
  modalBackground: '#000000',
  profileOverlay: '#0093d7',
  whiteOverlay: '#fafafa',
  carouselBackground: '#15b9ff',
  headerBackground: '#0093d7',
  statusBarColor: '#3CC5FF',
  headerText: '#fafafa',
  footerBackground: '#0093d7',
  footerText: '#fafafa',
  footerTextAccent: '#0075bf',
  pricesColor: 'greenyellow',
  pricesColor2: '#ff3434',
  circle: '#d8f3ff'
}

const mainBody: ViewStyle = {
  paddingBottom: 20,
  flex: 1,
  justifyContent: 'flex-start',
  alignItems: 'center',
  width: '100%'
}

const mainContainer: ViewStyle = {
  flex: 1,
  alignItems: 'center',
  backgroundColor: colors.backgroundWhite,
  width: '100%'
}

const itemPic: ViewStyle = {
  height: 65,
  width: 100,
  alignSelf: 'center'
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
      generalTextColor: colors.textWhite,
      buttonTextColor: colors.brightWhite1,
      dialogTextColor: colors.textWhite,
      splashTextColor: colors.midGrey1,
      midGreyText: colors.midGrey5
    },
    background: {
      listItemBackground: colors.backgroundWhite,
      listItemSeparator: colors.midGrey3,
      generalBackground: colors.backgroundWhite,
      buttonBackground: colors.backgroundBlue,
      dialogBackground: colors.darkBlue1,
      adBackground: colors.backgroundWhite,
      splashBackground: colors.backgroundWhite,
      lightGreyBackground: colors.lightGrey3
    },
    icons: {
      activeIcon: '#15b9ff',
      inActiveIcon: '#aaaaaa',
      inActiveIconLighter: '#bbbbbb'
    }
  }

  common = {
    mainContainer,
    mainBody,
    innerContentWidth: '90%',
    mainTitle: {
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      width: '80%',
      fontSize: height / 30,
      lineHeight: height / 20,
      fontWeight: 'bold'
    },
    subTitle: {
      fontWeight: 'normal',
      fontSize: 15,
      color: colors.textGrey,
      paddingBottom: height / 20
    },
    itemPic,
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
    },
    filterToggle: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      width: 100,
      height: 30,
      backgroundColor: colors.disabledGrey,
      borderRadius: 20
    },
    filterToggleClose: {
      fontFamily: fonts.mainFontRegular,
      fontSize: 12,
      color: colors.disabledGreyClose,
      marginHorizontal: 8
    },
    filterToggleText: {
      fontFamily: fonts.mainFontBold,
      fontSize: 12,
      color: colors.textWhite
    },
    filterToggleEnabled: {
      backgroundColor: colors.enabledBlue
    },
    filterToggleEnabledClose: {
      color: colors.enabledBlueClose
    },
    textInput: {
      fontFamily: fonts.mainFontRegular,
      fontSize: 18,
      width: '90%',
      borderRadius: 5,
      padding: 7
    }
  }
}

export default new Styles()
