import React from 'react';
import {
    View,
    Text,
    Image,
    Platform,
    Dimensions,
} from 'react-native';

import AppIntroSlider from 'react-native-app-intro-slider';

import Config from './common/Config';
import Styles from './common/Styles';
import DGText from './common/DGText';
import { StackActions, NavigationActions } from 'react-navigation';
import DGLanguageToggle from './common/DGLanguageToggle';

const { height } = Dimensions.get('window');

export default class Carousel extends React.Component {
    state = {
        toggleRefresh: false,
    };

    _onDone = () => {
        // ApiConn.getStores([]);
        // this.props.navigation.navigate("MainDrawer");
        const resetAction = StackActions.reset({  // Redirect to MainDrawer.
            index: 0,
            actions: [NavigationActions.navigate({ routeName: 'Login' })],
        });
        this.props.navigation.dispatch(resetAction);
    }

    _renderItem = (props) => {
        const thisIcon = (
            <Image
                style={{
                    // width: 200,
                    flex: 1,
                    // minHeight: 100,
                    // maxHeight: 400,
                }}
                resizeMode='contain'
                source={props.icon}
            />
        );

        return (
            <View style={{
                backgroundColor: props.backgroundColor,
                width: props.width,
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <DGLanguageToggle
                    textStyle={{ color: Styles.colors.textBlue, borderColor: Styles.colors.textBlue, }}
                    onToggle={() => { this.setState({ toggleRefresh: !this.state.toggleRefresh, }); }} />

                <View
                    style={{ position: 'absolute', top: 40, left: 35, zIndex: 3 }}>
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
                    flex: 2,
                    marginTop: height / 10,
                    marginBottom: height / 50,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}>
                    {thisIcon}
                </View>
                <View style={{
                    flex: 1,
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                }}>
                    <Text style={{
                        fontFamily: (Platform.OS === 'android') ? 'sans-serif' : 'Helvetica',
                        fontSize: height / 20,
                        fontWeight: '900',
                        color: Styles.colors.textBlue,
                        marginBottom: height / 60,
                        textAlign: 'center',
                    }}>{props.title}</Text>
                    <DGText style={{
                        fontSize: height / 40,
                        color: Styles.colors.darkBlue2,
                        textAlign: 'center',
                        flex: 1,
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
                activeDotStyle={{ backgroundColor: Styles.colors.backgroundBlue }}
                renderSkipButton={() => (<Text style={{ fontSize: height / 40, textAlign: 'center', color: Styles.colors.textBlue, }}>{Config.i18n("slideSkip")}</Text>)}
                renderDoneButton={() => (
                    <Text style={{
                        fontSize: height / 40,
                        textAlign: 'center',
                        marginHorizontal: 30,
                        paddingVertical: height / 80,
                        borderRadius: 10,
                        color: Styles.colors.textWhite,
                        backgroundColor: Styles.colors.backgroundBlue,
                        overflow: "hidden"
                    }}>
                        {Config.i18n("slideDone")}
                    </Text>
                )}
            />
        );
    }
}