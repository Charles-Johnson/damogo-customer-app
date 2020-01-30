// @ts-nocheck
import React from 'react';
import { View, Text, Animated, PanResponder } from 'react-native';


export default class DGSlider extends React.Component<Props, State> {
    _previousLeft: number = 20;
    _previousTop: number = 84;
    state: State = {
        left: 20,
        top: 84,
        pressed: false,
    };
    _handleStartShouldSetPanResponder = (
        event: PressEvent,
        gestureState: GestureState,
    ): boolean => {
        // Should we become active when the user presses down on the circle?
        return true;
    };

    _handleMoveShouldSetPanResponder = (
        event: PressEvent,
        gestureState: GestureState,
    ): boolean => {
        // Should we become active when the user moves a touch over the circle?
        return true;
    };

    _handlePanResponderGrant = (
        event: PressEvent,
        gestureState: GestureState,
    ) => {
        this.setState({
            pressed: true,
        });
    };

    _handlePanResponderMove = (event: PressEvent, gestureState: GestureState) => {
        this.setState({
            left: this._previousLeft + gestureState.dx,
            top: this._previousTop + gestureState.dy,
        });
    };

    _handlePanResponderEnd = (event: PressEvent, gestureState: GestureState) => {
        this.setState({
            pressed: false,
        });
        this._previousLeft += gestureState.dx;
        this._previousTop += gestureState.dy;
    };

    _panResponder: PanResponderInstance = PanResponder.create({
        onStartShouldSetPanResponder: this._handleStartShouldSetPanResponder,
        onMoveShouldSetPanResponder: this._handleMoveShouldSetPanResponder,
        onPanResponderGrant: this._handlePanResponderGrant,
        onPanResponderMove: this._handlePanResponderMove,
        onPanResponderRelease: this._handlePanResponderEnd,
        onPanResponderTerminate: this._handlePanResponderEnd,
    });

    render() {
        return (
            <View style={{ flex: 1 }}>
                <View style={[{
                    width: '80%',
                    height: 75,
                    borderRadius: 50,
                    borderColor: 'black',
                    borderWidth: 1,
                    justifyContent: 'center',
                    position: 'absolute',
                    left: this.state.left,
                    top: this.state.top
                }, {
                    translateX: this.state.left,
                    translateY: this.state.top,
                    backgroundColor: this.state.pressed ? 'blue' : 'green',
                },]} {...this._panResponder.panHandlers}>

                    <View style={{ width: 60, height: 60, borderRadius: 50, borderColor: 'black', borderWidth: 1, }}></View>
                </View>
            </View>
        )
    }
}