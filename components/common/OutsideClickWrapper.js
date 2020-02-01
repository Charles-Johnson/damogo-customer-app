import React from 'react'
import { StyleSheet, View } from 'react-native'
// TODO: Test on android
const OutsideClickWrapper = ({ onOutsideClick, visible, children }) => {
    const handleClick = () => visible && onOutsideClick ? onOutsideClick() : {}
    const zIndex = visible ? 1 : 0
    return visible ?
        <View style={[styles.wrapper, { zIndex }]}
            onTouchEnd={handleClick}
        >
            {children}
        </View>
        : children

}

export default OutsideClickWrapper

const styles = StyleSheet.create({
    wrapper: {
        position: 'absolute',
        right: 0,
        left: 0,
        top: 0,
        bottom: 0,
    }
})