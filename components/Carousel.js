import React from 'react';
import {
    View,
    Text,
    StatusBar,
} from 'react-native';

import AppIntroSlider from 'react-native-app-intro-slider';

import Config from './common/Config';
import Styles from './common/Styles';
import DGText from './common/DGText';
import DGLanguageToggle from './common/DGLanguageToggle';


export default class Carousel extends React.Component {
    state = {
        toggleRefresh: false,
    };

    _onDone = () => {
        this.props.navigation.navigate("Login");
    }

    _renderItem = (props) => {
        return (
            <View style={{
                backgroundColor: props.backgroundColor,
                width: props.width,
                height: props.height,
            }}>
                <DGLanguageToggle
                    textStyle={{ color: Styles.colors.textWhite, borderColor: Styles.colors.textWhite, }}
                    onToggle={() => { this.setState({ toggleRefresh: !this.state.toggleRefresh, }); }}
                />
                <View style={{
                    // height: 250,
                    marginTop: 125,
                    marginBottom: 50,
                    // justifyContent: 'center',
                    alignItems: 'center',
                }}>
                    <Text style={{
                        fontFamily: Styles.fonts.awesomeSolid,
                        fontSize: 100,
                        color: Styles.colors.textWhite,
                    }}>{props.icon}</Text>
                </View>
                <View style={{
                    flex: 1,
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                }}>
                    <Text style={{
                        // fontFamily: Styles.fonts.mainFontBold,
                        fontFamily: 'sans-serif',
                        fontSize: 40,
                        fontWeight: '900',
                        color: Styles.colors.textWhite,
                        marginBottom: 15,
                        textAlign: 'center',
                    }}>{props.title}</Text>
                    <DGText style={{
                        color: Styles.colors.textWhite,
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
                icon: '\uf4d3',
                backgroundColor: Styles.colors.carouselSlide1Background,
            },
            {
                key: 'carouselTwo',
                title: Config.i18n("slideTwoTitle"),
                text: Config.i18n("slideTwoText"),
                icon: '\uf582',
                backgroundColor: Styles.colors.carouselSlide2Background,
            },
            {
                key: 'carouselThree',
                title: Config.i18n("slideThreeTitle"),
                text: Config.i18n("slideThreeText"),
                icon: '\uf164',
                backgroundColor: Styles.colors.carouselSlide3Background,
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
                buttonStyle={{ borderRadius: 10, }}
                buttonTextStyle={{ fontSize: 14, }}
            />
        );
    }
}