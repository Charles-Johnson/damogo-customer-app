import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    Animated
} from 'react-native';

import Styles from './Styles';
export default class DGToastMessage extends React.Component {
    constructor(props) {
        super(props);

        this.moveAnimation = new Animated.Value(-10);
        this.fadeAnim = new Animated.Value(0) // init opacity 0
    }
    componentDidMount() {
        console.log("DGToastMessage: componentDidMount")
        Animated.spring(this.moveAnimation, {
            toValue: 75,
            duration: 500
        }).start();
        Animated.timing(
            // Uses easing functions
            this.fadeAnim, // The value to drive
            {
                toValue: 1,
                duration: 500
            }, // Configuration
        ).start(); // Don't forget start!
        setTimeout(() => {
            Animated.timing(
                // Uses easing functions
                this.fadeAnim, // The value to drive
                {
                    toValue: 0,
                    duration: 200
                }, // Configuration
            ).start(); // Don't forget start!
            Animated.spring(
                this.moveAnimation,
                {
                    toValue: -10,
                    duration: 500
                }
            ).start()

        }, 2000);
    }

    render() {
        return (
            <Animated.View
                style={{ backgroundColor: 'rgba(52, 52, 52, 0.8)', position: 'absolute', bottom: this.moveAnimation, zIndex: 1, opacity: this.fadeAnim, width: '50%', paddingVertical: 10, borderRadius: 13, alignItems: 'center' }}>
                <Text style={{ color: Styles.colors.textWhite, paddingHorizontal: 15, textAlign: 'center' }}>
                    {this.props.message}
                </Text>
            </Animated.View >
        )
    }
}
