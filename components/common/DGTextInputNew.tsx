import React, { useState } from 'react'
import {
    View,
    Text,
    Image,
    TextInput,
    StyleSheet,
    ViewStyle,
} from 'react-native'

import Styles from './Styles'
import Config from './Config'

type Props = {
    label: string;
    errorText: string;
    showCheckIcon: boolean;
    value: string;
    styleWrapper: ViewStyle;
    style: ViewStyle;
}
const DGTextInputNew = (props: Props) => {
    const { label, errorText, showCheckIcon, value } = props

    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>{label}</Text>
            <View style={[styles.inputWrapper, props.styleWrapper]}>
                <TextInput
                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                    underlineColorAndroid="transparent"
                    maxLength={50}
                    value={value}
                    {...props}
                    style={[styles.textInput, props.style]}
                />
                {showCheckIcon && !errorText
                    ? <Image
                        style={styles.checkIcon}
                        source={Config.images.correctIcon}
                    /> : null
                }
                {showCheckIcon && errorText
                    ? <Image
                        style={styles.checkIcon}
                        source={Config.images.wrongIcon}
                    /> : null
                }
                <Text style={styles.errorText}>{errorText || ''}</Text>
            </View>
        </View>
    )
}
export default DGTextInputNew;
const styles = StyleSheet.create({
    wrapper: {
        marginBottom: 27,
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
    errorText: {
        position: "absolute",
        bottom: -20,
        right: 0,
        fontSize: 10,
        color: "red"
    },
    checkIcon: {
        position: "absolute",
        right: 5,
    }
})
