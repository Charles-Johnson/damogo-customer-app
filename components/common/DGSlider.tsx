// @ts-nocheck
import React from 'react';
import {
    View,
    Text,
    Animated,
    PanResponder,
    Alert,
    PanResponderGestureState,
    GestureResponderEvent,
    PanResponderInstance,
    Dimensions,
    StyleSheet
} from 'react-native';
import Styles from './Styles';

interface Props {
    onDone: () => void;
}

const screenWidth: number = Dimensions.get("screen").width;
const fullLength: number = screenWidth * .8;
const fullSwipeLength: number = fullLength - 80;
const halfLength: number = fullLength / 2;
const fourthLength: number = fullLength / 4 - 80;
const minPosition: number = -3;
/**
 * Calls onDone whenever swipe event if finished. Looking at the velocity of the swipe and distance. Acceptsd if its more than half or more than fourth with enough velocity.
 * IMPORTANT: do not render this element if the order is already received
 * @param onDone function that is called on swiping
 */
export default class DGSlider extends React.Component<Props> {

    _previousLeft: number = minPosition;
    left: Animated.Value = new Animated.Value(minPosition);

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
        if (this._previousLeft + gestureState.dx > fullSwipeLength || this._previousLeft + gestureState.dx < minPosition) return false;
        else return true;
    }

    _handlePanResponderMove = (event: GestureResponderEvent, gestureState: PanResponderGestureState) => {
        if (this._validMove(gestureState)) {
            this.left.setValue(this._previousLeft + gestureState.dx);
        }
    };

    _moveFinished = (gestureState: PanResponderGestureState) => {
        console.log("gestureState.vx: ", gestureState.vx)
        console.log("gestureState.dx: ", gestureState.dx)
        if ((gestureState.vx > 1 && gestureState.dx > fourthLength) || gestureState.dx > halfLength) {
            Alert.alert("Done")
            // Do whatever to thank the user
            // this.props.onDone
            Animated.timing(this.left, {
                toValue: fullSwipeLength,
                duration: 300,
            }).start();
        } else {
            Animated.timing(this.left, {
                toValue: minPosition,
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
            <View style={styles.mainContainer}>
                <View style={styles.swipeBorder} >
                    <Animated.View style={[styles.runningCircle, { transform: [{ translateX: this.left }] }]}
                        {...this._panResponder.panHandlers}>
                    </Animated.View>
                </View>
            </View >

        )
    }
}
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    swipeBorder: {
        width: fullLength,
        height: 75,
        borderRadius: 50,
        borderColor: 'black',
        borderWidth: 1,
        justifyContent: 'center'
    },
    runningCircle: {
        width: 80,
        height: 80,
        borderRadius: 50,
        backgroundColor: Styles.colors.backgroundBlue,
    }

})