import React from 'react';
import {
    View,
    Text,
    Image,
    StatusBar,
    Platform,
    TouchableOpacity
} from 'react-native';

import AppIntroSlider from 'react-native-app-intro-slider';

import Config from './common/Config';
import Styles from './common/Styles';
import DGText from './common/DGText';
import DGLanguageToggle from './common/DGLanguageToggle';
import { StackActions, NavigationActions } from 'react-navigation';

export default class Carousel extends React.Component {
    state = {
        toggleRefresh: false,
    };

    _onDone = () => {
        // ApiConn.getStores([]);
        // this.props.navigation.navigate("MainDrawer");
        const resetAction = StackActions.reset({  // Redirect to MainDrawer.
            index: 0,
            actions: [NavigationActions.navigate({ routeName: 'MainDrawer' })],
        });
        this.props.navigation.dispatch(resetAction);
    }

    _renderItem = (props) => {
        let thisIcon = null;
        if (typeof this.icon === 'string') {
            thisIcon = (
                <Text style={{
                    fontFamily: Styles.fonts.awesomeSolid,
                    fontSize: 100,
                    color: Styles.colors.textBlue,
                }}>{props.icon}</Text>
            );
        }
        else {
            thisIcon = (
                <Image
                    style={{
                        // width: 200,
                        flex: 1,
                        minHeight: 200,
                        maxHeight: 400
                        // backgroundColor: 'red'
                    }}
                    resizeMode='contain'
                    source={props.icon}
                />
            );
        }

        return (
            <View style={{
                backgroundColor: props.backgroundColor,
                width: props.width,
                flex: 1,
                // height: props.height,
                // width: '100%',
                // height: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                // backgroundColor: 'cyan',
                // borderWidth: 1, borderColor: 'red',
            }}>
                {/* <TouchableOpacity style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    margin: 20,
                    justifyContent: 'center',
                    alignItems: 'center',
                }} onPress={() => {
                    this.props.navigation.navigate("DGFirstData");
                }}>
                    <DGText style={{
                        fontSize: 14,
                        textAlign: 'center',
                        width: 80,
                        paddingTop: 7,
                        paddingBottom: 5,
                        borderWidth: 1,
                        borderRadius: 7,
                    }}>PAYMENT</DGText>
                </TouchableOpacity> */}
                <DGLanguageToggle
                    textStyle={{ color: Styles.colors.textBlue, borderColor: Styles.colors.textBlue, }}
                    onToggle={() => { this.setState({ toggleRefresh: !this.state.toggleRefresh, }); }}
                />
                <View
                    style={{ position: 'absolute', top: 40, left: 35 }}>
                    <Text
                        style={{
                            fontFamily: (Platform.OS === 'android') ? 'sans-serif' : 'Helvetica',
                            fontSize: 35,
                            fontWeight: '900',
                            color: Styles.colors.darkBlue2,
                        }}>
                        {props.position}
                    </Text>
                </View>
                <View style={{
                    // height: 250,
                    // marginTop: 100,
                    marginBottom: 10,
                    justifyContent: 'center',
                    alignItems: 'center',
                    // borderWidth: 1, borderColor: 'red',
                    // backgroundColor: 'green',
                }}>
                    {thisIcon}
                </View>
                <View style={{
                    // flex: 1,
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    // borderWidth: 1, borderColor: 'red',
                }}>
                    <Text style={{
                        // fontFamily: Styles.fonts.mainFontBold,
                        fontFamily: (Platform.OS === 'android') ? 'sans-serif' : 'Helvetica',
                        fontSize: 35,
                        fontWeight: '900',
                        color: Styles.colors.textBlue,
                        marginBottom: 15,
                        textAlign: 'center',
                    }}>{props.title}</Text>
                    <DGText style={{
                        color: Styles.colors.darkBlue2,
                        textAlign: 'center',
                    }}>{props.text}</DGText>
                </View>
            </View>
        );
    }

    render() {
        // StatusBar.setTranslucent(true);
        slides = [
            {
                key: 'carouselOne',
                title: Config.i18n("slideOneTitle"),
                text: Config.i18n("slideOneText"),
                icon: Config.images.carouselIcon1,
                backgroundColor: Styles.colors.carouselSlide1Background,
                position: 1
            },
            {
                key: 'carouselTwo',
                title: Config.i18n("slideTwoTitle"),
                text: Config.i18n("slideTwoText"),
                icon: Config.images.carouselIcon2,
                backgroundColor: Styles.colors.carouselSlide2Background,
                position: 2
            },
            {
                key: 'carouselThree',
                title: Config.i18n("slideThreeTitle"),
                text: Config.i18n("slideThreeText"),
                icon: Config.images.carouselIcon3,
                backgroundColor: Styles.colors.carouselSlide3Background,
                position: 3
            },
        ];

        return (
            <AppIntroSlider
                slides={slides}
                renderItem={this._renderItem}
                onDone={this._onDone}
                hideNextButton={true}
                showSkipButton={true}
                onSkip={this._onDone}
                bottomButton={true}
                // buttonStyle={{ borderRadius: 10, }}
                // buttonTextStyle={{ fontSize: 14, }}
                renderSkipButton={() => (<Text style={{ fontSize: 14, textAlign: 'center', color: Styles.colors.textBlue, }}>{Config.i18n("slideSkip")}</Text>)}
                renderDoneButton={() => (
                    <Text style={{
                        fontSize: 14,
                        textAlign: 'center',
                        marginHorizontal: 30,
                        paddingVertical: 10,
                        borderRadius: 10,
                        color: Styles.colors.textWhite,
                        backgroundColor: Styles.colors.backgroundBlue,
                    }}>
                        {Config.i18n("slideDone")}
                    </Text>
                )}
            />
        );
    }
}