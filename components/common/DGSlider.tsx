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
import DGText from './DGText';

interface Props {
    onDone: () => void;
    text: string;

}

interface State {
    orderPickedUp: boolean
}

const screenWidth: number = Dimensions.get("screen").width;
const fullLength: number = screenWidth * .8;
const buttonSize: number = 80;
const fullSwipeLength: number = fullLength - buttonSize;
const halfLength: number = fullLength / 2;
const fourthLength: number = fullLength / 4 - buttonSize;
const minPosition: number = -3;
/**
 * Calls onDone whenever swipe event if finished. Looking at the velocity of the swipe and distance. Acceptsd if its more than half or more than fourth with enough velocity.
 * IMPORTANT: do not render this element if the order is already received
 * Returning null after 2000ms with animated fading. If you are unmounting this on onDone do it after 2000ms
 * @param onDone function that is called on swiping
 * @param text text displayed in the middle
 */
export default class DGSlider extends React.Component<Props, State> {
    state: State = {
        orderPickedUp: false
    };
    opacityValue: Animated.Value = new Animated.Value(1);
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
            this.props.onDone();
            Animated.parallel([
                Animated.timing(this.left, {
                    toValue: fullSwipeLength,
                    duration: 300,
                }),
                Animated.timing(this.opacityValue, {
                    toValue: 0,
                    duration: 2000,
                })
            ]).start()
            setTimeout(() => {
                this.setState({ orderPickedUp: true });
            }, 2300);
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
        return (!this.state.orderPickedUp ?
            <Animated.View style={[styles.mainContainer, { opacity: this.opacityValue }]}>
                <View style={styles.swipeBorder} >
                    <Animated.View style={[styles.runningCircle, { transform: [{ translateX: this.left }] }]}
                        {...this._panResponder.panHandlers}>
                    </Animated.View>
                </View>
                <View style={{ zIndex: 1, position: 'absolute' }}><DGText style={{ textAlign: 'center', }}>{this.props.text}</DGText></View>
            </Animated.View >
            :
            null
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
        width: buttonSize,
        height: buttonSize,
        borderRadius: 50,
        backgroundColor: Styles.colors.backgroundBlue,
        zIndex: 10
    }

})