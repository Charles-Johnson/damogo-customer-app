import React from 'react';
import {
    View,
    TouchableOpacity,
    Text,
    TextInput,
    StyleSheet,
} from 'react-native';

// import Config from './Config';
import Styles from './Styles';
import Config from './Config';

export default class DGTextInput extends React.Component {
    render() {
        const { iconClick, iconStyle } = this.props
        let iconWrapper = null;
        if (Config.exists("icon", this.props)) {
            iconWrapper = typeof iconClick === "function" ?
                (
                    <TouchableOpacity
                        style={[styles.iconWrapper, this.props.iconWrapperStyle]}
                        onPress={iconClick}
                    >
                        <Text style={[styles.icon, iconStyle]}>{this.props.icon}</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={[styles.iconWrapper, this.props.iconWrapperStyle]}>
                        <Text style={[styles.icon, iconStyle]}>{this.props.icon}</Text>
                    </View>
                );
        }

        let iconRightWrapper = null;
        if (Config.exists("iconRight", this.props)) {
            if (Config.exists("iconRightClick", this.props)) {
                iconRightWrapper = (
                    <TouchableOpacity
                        style={[styles.iconRightWrapper, this.props.iconRightWrapperStyle]}
                        onPress={() => this.props.iconRightClick()}>
                        <Text style={[styles.icon, this.props.iconRightStyle]}>{this.props.iconRight}</Text>
                        {/* <Text style={{ alignSelf: 'center', marginVertical: 'auto', backgroundColor: 'red' }}>ASD</Text> */}
                    </TouchableOpacity>
                );
            }
            else {

                iconRightWrapper = (
                    <View style={[styles.iconRightWrapper, this.props.iconRightWrapperStyle]}>
                        <Text style={[styles.icon, this.props.iconRightStyle]}>{this.props.iconRight}</Text>
                    </View>
                );
            }
        }

        return (
            <View style={[styles.inputWrapper, this.props.styleWrapper]}>
                {iconWrapper}
                <TextInput
                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                    underlineColorAndroid="transparent"
                    maxLength={50}
                    {...this.props}
                    style={[styles.textInput, this.props.style]}
                />
                {iconRightWrapper}
            </View>
        );
    }
}

const styles = StyleSheet.create({
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'center',
        backgroundColor: Styles.colors.textInputBackground,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: Styles.colors.textInputBorder,
        margin: 3,
    },
    iconWrapper: {
        width: 35,
        paddingLeft: 10,
        // backgroundColor: 'pink',
    },
    iconRightWrapper: {
        width: 35,
        // paddingRight: 10,
        // backgroundColor: 'yellow',
    },
    icon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 18,
        color: Styles.colors.textBlue,
    },
    textInput: {
        // flex: 1,
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 18,
        // lineHeight: 18,
        width: '100%',
        // width: 200,
        // borderRadius: 5,
        padding: 7,
        // backgroundColor: 'green',
    },
});