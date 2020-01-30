import React from 'react';
import {
    View,
    Text,
    Animated,
    PanResponder,
    Alert,
    PanResponderGestureState,
    GestureResponderEvent,
    PanResponderInstance
} from 'react-native';
import { SafeAreaView } from 'react-navigation';
import Styles from './Styles';
import { transform } from '@babel/core';

interface Props {

}

interface State {

}

export default class DGSlider extends React.Component<Props, State> {
    _previousLeft: number = -3;
    left = new Animated.Value(-3);

    _handleStartShouldSetPanResponder = (
        event: GestureResponderEvent,
        gestureState: PanResponderGestureState,
    ): boolean => {
        // Should we become active when the user presses down on the circle?
        return true;
    };

    _handleMoveShouldSetPanResponder = (
        event: GestureResponderEvent,
        gestureState: PanResponderGestureState,
    ): boolean => {
        // Should we become active when the user moves a touch over the circle?
        return true;
    };

    _validMove = (gestureState: PanResponderGestureState) => {
        if (this._previousLeft + gestureState.dx > 500 || this._previousLeft + gestureState.dx < 0) return false // TODO max distance
        else return true
    }

    _handlePanResponderMove = (event: GestureResponderEvent, gestureState: PanResponderGestureState) => {
        if (this._validMove(gestureState)) {
            this.left.setValue(this._previousLeft + gestureState.dx);
        }
    };

    _moveFinished = (gestureState: PanResponderGestureState) => {
        console.log("gestureState.vx: ", gestureState.vx)
        console.log("gestureState.dx: ", gestureState.dx)
        if ((gestureState.vx > 1 && gestureState.dx > 30) || gestureState.dx > 100) { // TODO max and min value and half screen
            Alert.alert("Done")
            // Do whatever to thank the user
            // this.props.onDone
            Animated.timing(this.left, {
                toValue: 200, // TODO max value
                duration: 300,
            }).start();
        } else {
            Animated.timing(this.left, {
                toValue: 0,
                duration: 300,
            }).start();
        }
    }

    _handlePanResponderEnd = (event: GestureResponderEvent, gestureState: PanResponderGestureState) => {
        this._moveFinished(gestureState);
    };

    _panResponder: PanResponderInstance = PanResponder.create({
        onStartShouldSetPanResponder: this._handleStartShouldSetPanResponder,
        onMoveShouldSetPanResponder: this._handleMoveShouldSetPanResponder,
        onPanResponderMove: this._handlePanResponderMove,
        onPanResponderRelease: this._handlePanResponderEnd,
        onPanResponderTerminate: this._handlePanResponderEnd,
    });

    render() {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <View style={{
                    width: '80%',
                    height: 75,
                    borderRadius: 50,
                    borderColor: 'black',
                    borderWidth: 1,
                    justifyContent: 'center'
                }} >

                    <Animated.View style={[
                        {
                            width: 80,
                            height: 80,
                            borderRadius: 50,
                            backgroundColor: Styles.colors.backgroundBlue,
                        }, { transform: [{ translateX: this.left }] }]}
                        {...this._panResponder.panHandlers}>

                    </Animated.View>
                </View>
            </View >

        )
    }
}