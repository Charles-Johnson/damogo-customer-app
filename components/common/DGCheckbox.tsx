import React, { useState } from "react"
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle, TextStyle } from "react-native"
import Styles from './Styles'

type Props = {
    checked: boolean;
    conditionText: string;
    containerStyle?: ViewStyle;
    space?: number;
    textStyle?: TextStyle;
    bgColor?: string;
    conditionFirst?: boolean;
    onChange: (checked: boolean) => void;
};

const DGCheckbox = (props: Props) => {
    const {
        checked,
        onChange,
        containerStyle,
        textStyle,
        space = 10,
        bgColor,
        conditionText,
        conditionFirst,
        ...rest
    } = props

    const spaceBetween = { width: space }
    const row = conditionFirst ? 'row-reverse' : 'row'
    const checkboxBg = bgColor || Styles.colors.medBlue3

    return (
        <TouchableOpacity
            style={[styles.checkBox, { flexDirection: row }, containerStyle]}
            onPress={() => onChange(!checked)}
            {...rest}
        >
            <View style={styles.buttonContainer}>
                {checked &&
                    <View style={[styles.iconContainer, { backgroundColor: checkboxBg }]}>
                        <View style={[styles.checkIcon]} />
                    </View>
                }
                {!checked && <View style={styles.unChecked} />}
                <View style={spaceBetween} />
                <Text style={[styles.conditionTextStyle, textStyle]} >
                    {conditionText}
                </Text>
            </View>
        </TouchableOpacity>
    )
}

export default DGCheckbox
export const ICON_SIZE = 24;

const styles = StyleSheet.create({
    checkBox: {
        flexDirection: "row",
        alignItems: "center",
    },
    buttonContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    unChecked: {
        height: ICON_SIZE,
        width: ICON_SIZE,
        borderColor: "gray",
        borderWidth: 1,
    },
    iconContainer: {
        width: ICON_SIZE,
        height: ICON_SIZE,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
    },
    checkIcon: {
        left: 8,
        position: "absolute",
        top: 3,
        width: 8,
        height: 14,
        borderColor: "white",
        borderTopWidth: 0,
        borderRightWidth: 2,
        borderBottomWidth: 2,
        borderLeftWidth: 0,
        transform: [{ rotate: "45deg" }]
    },
    conditionTextStyle: {
        fontSize: 12,
        fontWeight: 'normal',
        color: Styles.colors.textGrey
    }
})

