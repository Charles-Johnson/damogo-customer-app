import React from 'react'
import {
    View,
    TouchableOpacity,
    Text,
    TextInput,
    StyleSheet,
    Dimensions,
} from 'react-native'
import Styles from './Styles'
const { height } = Dimensions.get('window')

export default class DGTextInputNew extends React.Component {
    render () {
        const { iconClick, iconStyle, label } = this.props
        let iconWrapper = null
        if (this.props.icon) {
            iconWrapper = typeof iconClick === "function"
                ? (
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
                )
        }

        let iconRightWrapper = null
        if (this.props.iconRight) {
            if (this.props.iconRightClick) {
                iconRightWrapper = (
                    <TouchableOpacity
                        style={[styles.iconRightWrapper, this.props.iconRightWrapperStyle]}
                        onPress={() => this.props.iconRightClick()}>
                        <Text style={[styles.icon, this.props.iconRightStyle]}>{this.props.iconRight}</Text>
                        {/* <Text style={{ alignSelf: 'center', marginVertical: 'auto', backgroundColor: 'red' }}>ASD</Text> */}
                    </TouchableOpacity>
                )
            } else {
                iconRightWrapper = (
                    <View style={[styles.iconRightWrapper, this.props.iconRightWrapperStyle]}>
                        <Text style={[styles.icon, this.props.iconRightStyle]}>{this.props.iconRight}</Text>
                    </View>
                )
            }
        }

        return (
            <View style={styles.wrapper}>
                <Text style={styles.label}>{label}</Text>
                <View style={[styles.inputWrapper, this.props.styleWrapper]}>
                    {/* {iconWrapper} */}
                    <TextInput
                        placeholderTextColor={Styles.colors.textInputPlaceholder}
                        underlineColorAndroid="transparent"
                        maxLength={50}
                        {...this.props}
                        style={[styles.textInput, this.props.style]}
                    />
                    {/* {iconRightWrapper} */}
                </View>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: height / 35,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 5,
        borderBottomWidth: 1,
        borderColor: Styles.colors.medBlue3,
    },
    iconWrapper: {
        width: 35,
        paddingLeft: 10,
    },
    iconRightWrapper: {
        width: 35,
    },
    icon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 18,
        color: Styles.colors.textBlue,
    },
    label: {
        fontSize: 12,
        lineHeight: 15,
        marginBottom: 6,
        fontWeight: 'bold',
        color: Styles.colors.textDark,
        marginVertical: 5
    },
    textInput: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 18,
        color: Styles.colors.textDark,
        width: '100%',
        padding: 7,
    },
})
