// External fonts object to be used inside the Styles class for other properties of the Styles class.
const fonts = {
    mainFontRegular: 'GibsonRegular',
    // mainFontRegular: 'GibsonLight',
    // mainFontRegular: 'GothicA1-Regular',
    // mainFontRegularItalic: 'Gibson-RegularItalic',
    mainFontBold: 'GibsonSemibold',
    // mainFontBold: 'GibsonRegular',
    // mainFontBold: 'GothicA1-SemiBold',
    // mainFontBold: 'GothicA1-Bold',
    // mainFontBoldItalic: 'Gibson-BoldItalic',
    awesomeRegular: 'FontAwesome5FreeRegular',
    awesomeSolid: 'FontAwesome5FreeSolid',
    awesomeBrands: 'FontAwesome5BrandsRegular',
}

// External colors object to be used inside the Styles class for other properties of the Styles class.
const colors = {
    // Color palette from designer.
    lightBlue1: "rgb(123, 202, 239)",
    lightBlue2: "rgb(68, 178, 232)",
    medBlue1: "rgb(0, 147, 215)",
    medBlue2: "rgb(0, 117, 191)",
    darkBlue1: "rgb(0, 109, 182)",
    darkBlue2: "rgb(3, 46, 71)",
    greyBlue: "rgb(116, 139, 155)",
    brightRed: "rgb(255, 52, 52)",
    brightWhite1: "rgb(255, 255, 255)",
    brightWhite2: "rgb(250, 250, 250)",
    lightGrey: "rgb(232, 229, 229)",
    midGrey1: "rgb(219, 214, 209)",
    midGrey2: "rgb(196, 196, 196)",
    midGrey3: "rgb(169, 169, 169)",
    darkGrey: "rgb(129, 125, 125)",

    // Basic common colors.
    backgroundBlue: "rgb(0, 147, 215)",
    backgroundWhite: "rgb(250, 250, 250)",
    textBlue: "rgb(0, 147, 215)",
    textWhite: "rgb(250, 250, 250)",
    separatorGrey: "rgb(219, 214, 209)",
    disabledGrey: "rgb(196, 196, 196)",
    disabledGreyClose: "rgb(232, 229, 229)",
    enabledBlue: "rgb(0, 117, 191)",
    enabledBlueClose: "rgb(3, 46, 71)",
    // textInputBackground: "rgb(232, 229, 229)",
    textInputBackground: "rgb(250, 250, 250)",
    textInputBorder: "rgb(196, 196, 196)",
    textInputPlaceholder: "rgb(169, 169, 169)",
    textInputInvalid: "rgba(255, 52, 52, 0.3)",
    modalBackground: "rgba(0, 0, 0, 0.8)",
    profileOverlay: "rgba(0, 147, 215, 0.75)",
    whiteOverlay: "rgba(250, 250, 250, 0.75)",
    carouselSlide1Background: "rgb(250, 250, 250)",
    carouselSlide2Background: "rgb(250, 250, 250)",
    carouselSlide3Background: "rgb(250, 250, 250)",
    // carouselSlide4Background: "rgb(0, 117, 191)",
    headerBackground: "rgb(0, 147, 215)",
    headerText: "rgb(250, 250, 250)",
    footerBackground: "rgb(0, 147, 215)",
    footerText: "rgb(250, 250, 250)",
    footerTextAccent: "rgb(0, 117, 191)",
    pricesColor: "greenyellow",
    pricesColor2: "rgb(255, 52, 52)",
}

// Shared styles.
class Styles {
    // Most of the fonts used in the UI.
    // Try to use these fonts for all screens, so that the fonts across screens can be consistent and updated together.
    fonts = {
        ...fonts  // Repeated in the exported class object for access by other components.
    }

    // Most of the colors used in the UI.
    // Try to use these colors for all screens, so that the colors across screens can be consistent and updated together.
    colors = {
        ...colors,  // Repeated in the exported class object for access by other components.
        listItemBackground: colors.backgroundWhite,
        listItemSeparator: colors.midGrey3,
        generalBackground: colors.backgroundWhite,
        generalTextColor: colors.textWhite,
        buttonBackground: colors.backgroundBlue,
        buttonTextColor: colors.brightWhite1,
        dialogBackground: colors.darkBlue1,
        dialogTextColor: colors.textWhite,
        adBackground: colors.backgroundWhite,
        splashBackground: colors.backgroundWhite,
        splashTextColor: colors.midGrey1,
    };

    common = {
        mainContainer: {
            flex: 1,
            alignItems: 'center',
            backgroundColor: colors.backgroundWhite,
            width: '100%',
            // height: '100%',
            // height: 100,
            // borderWidth: 2, borderColor: 'pink',
        },
        mainBody: {
            paddingBottom: 20,
            flex: 1,
            justifyContent: 'flex-start',
            alignItems: 'center',
            width: '100%',
            // borderWidth: 2, borderColor: 'green',
        },
        filterWrapper: {
            width: '100%',
        },
        headerSeparator: {
            alignSelf: 'center',
            width: '90%',
            height: 1,
            borderBottomWidth: 1,
            borderBottomColor: colors.separatorGrey,
        },
        outerListWrapper: {
            width: '100%',
            marginTop: 10,
            // backgroundColor: 'pink',
            // borderWidth: 1, borderColor: 'pink',
        },
        itemsListTitleWrapper: {
            justifyContent: 'center',
            alignItems: 'center',
            // marginTop: 20,
            height: 40,
            width: '100%',
            backgroundColor: colors.backgroundWhite,
            // backgroundColor: 'green',
        },
        itemsListTitle: {
            fontFamily: fonts.mainFontBold,
            fontSize: 16,
            // backgroundColor: 'green',
        },
        itemsListWrapper: {
            // flex: 1,
            // marginTop: 10,
            // marginBottom: 10,
            paddingHorizontal: 3,
            width: '100%',
            // borderWidth: 1, borderColor: 'blue',
        },
        itemsList: {
            paddingHorizontal: 10,
            backgroundColor: colors.backgroundWhite,
            borderRadius: 10,
            overflow: 'hidden',
            width: '100%',
            // borderWidth: 1, borderColor: 'green',
            // borderWidth: 0, borderColor: 'transparent',
            // backgroundColor: 'red',
        },
        itemOuterView: {
            // paddingHorizontal: 20,
            // flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            position: "relative",
            height: 75,
            width: '100%',
            // backgroundColor: 'blue',
        },
        itemInnerView: {
            paddingHorizontal: 10,
            flexDirection: 'row',
            // justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            height: '100%',
            // borderBottomWidth: 1,
            // borderBottomColor: colors.separatorGrey,
            // backgroundColor: 'red',
        },
        itemSideMargin: {
            position: 'absolute',
            left: 0,
            width: 10,
            height: 65,
        },
        itemTextLeft: {
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        itemTextWrapper: {
            flex: 1,
            // flexDirection: 'row',
            // justifyContent: 'space-between',
            paddingLeft: 10,
        },
        itemTextRightIcon: {
            fontFamily: fonts.awesomeSolid,
            fontSize: 22,
            color: colors.textBlue,
        },
        itemPic: {
            // marginTop: 1,
            height: 65,
            width: 100,
            alignSelf: 'center',
        },
        separator: {
            borderBottomWidth: 1,
            borderBottomColor: colors.separatorGrey,
        },
        dropShadow: {
            // For Android.
            elevation: 20,
            borderTopWidth: 0,  // Sometimes the drop shadow doesn't show unless there's a border.

            // For iOS.
            shadowOffset: { width: 10, height: 10 },
            shadowColor: "grey",
            shadowOpacity: 0.5,
            shadowRadius: 10,
        },
        dropShadowShallow: {
            // For Android.
            elevation: 5,
            borderTopWidth: 0,  // Sometimes the drop shadow doesn't show unless there's a border.

            // For iOS.
            shadowOffset: { width: 3, height: 3 },
            shadowColor: "grey",
            shadowOpacity: 0.5,
            backgroundColor: 'white',
            shadowRadius: 3,
        },
        filterToggleWrapper: {
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: 10,
            width: '100%',
        },
        filterToggle: {
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center',
            width: 100,
            height: 30,
            backgroundColor: colors.disabledGrey,
            borderRadius: 20,
        },
        filterToggleClose: {
            fontFamily: fonts.mainFontRegular,
            fontSize: 12,
            color: colors.disabledGreyClose,
            marginHorizontal: 8,
        },
        filterToggleText: {
            fontFamily: fonts.mainFontBold,
            fontSize: 12,
            color: colors.textWhite,
        },
        filterToggleEnabled: {
            backgroundColor: colors.enabledBlue,
        },
        filterToggleEnabledClose: {
            color: colors.enabledBlueClose,
        },
        textInputWrapper: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.textInputBackground,
            borderRadius: 5,
            borderWidth: 1, borderColor: colors.textInputBorder,
            margin: 5,
        },
        textInput: {
            fontFamily: fonts.mainFontRegular,
            fontSize: 18,
            width: "90%",
            // paddingTop: 0, paddingBottom: 0,  // TextInput has default padding. Boo.
            borderRadius: 5,
            padding: 7,
            // borderWidth: 1,
            // borderColor: "red",
        },
    }
}

export default new Styles();
