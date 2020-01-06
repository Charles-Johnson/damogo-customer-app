import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    Animated
} from 'react-native';

import Styles from './Styles';
import Config from './Config';
export default class DGToastMessage extends React.Component {
    constructor(props) {
        super(props);

        this.moveAnimation = new Animated.Value(0);
        this.fadeAnim = new Animated.Value(0) // init opacity 0
    }
    componentDidMount() {
        Config.log(5, "DGToastMessage: componentDidMount")
        // TODO refactor me:D
        Animated.spring(this.moveAnimation, {
            toValue: -100,
            duration: 500,
            useNativeDriver: true
        }).start();
        Animated.timing(
            // Uses easing functions
            this.fadeAnim, // The value to drive
            {
                toValue: 1,
                duration: 500,
                useNativeDriver: true
            }, // Configuration
        ).start(); // Don't forget start!
        setTimeout(() => {
            Animated.timing(
                // Uses easing functions
                this.fadeAnim, // The value to drive
                {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true
                }, // Configuration
            ).start(); // Don't forget start!
            Animated.spring(
                this.moveAnimation,
                {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: true
                }
            ).start()

        }, 2000);
    }

    render() {
        return (
            <Animated.View
                style={{ backgroundColor: 'rgba(52, 52, 52, 0.8)', position: 'absolute', bottom: 0, transform: [{ translateY: this.moveAnimation }], zIndex: 1, opacity: this.fadeAnim, width: '50%', paddingVertical: 10, borderRadius: 13, alignItems: 'center' }}>
                <Text style={{ color: Styles.colors.textWhite, paddingHorizontal: 15, textAlign: 'center' }}>
                    {this.props.message}
                </Text>
            </Animated.View >
        )
    }
}
