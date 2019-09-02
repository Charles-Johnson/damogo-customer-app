import React, { Component } from 'react';
import {
    StyleSheet,
    TouchableWithoutFeedback,
    Text,
    Image,
    View,
    Animated,
    AlertIOS,
    PanResponder,
    Dimensions,
    TouchableOpacity,
    Easing,
} from 'react-native';
import Config from './Config';
import Styles from './Styles';

// var TENSION = 800;
// var FRICTION = 90;
const TAB_FOOTER_HEIGHT = 49;  // Per source code in react-navigation/react-navigation-tabs/BottomTabBar.js. See DEFAULT_HEIGHT.
// const UPPER_SCREEN_HEIGHT = Dimensions.get('window').height - TAB_FOOTER_HEIGHT;
const FINGER_OFFSET = 0;
const DRAWER_HANDLE_HEIGHT = 25;
const LOWER_OFFSET_LIMIT = Dimensions.get('window').height - TAB_FOOTER_HEIGHT - DRAWER_HANDLE_HEIGHT - FINGER_OFFSET;

export default class DGDraggableView extends Component {
    constructor(props) {
        super(props);

        this.state = {
            // touched: false,
            // moving: false,
            // position: new Animated.Value(this.props.initialDrawerPosition - this.props.offsetHeight),
            // containerHeight: this.props.initialDrawerPosition - this.props.offsetHeight,
            // position: new Animated.Value(this.props.initialDrawerPosition),
            translationValue: new Animated.Value(0),
        };

        this.touched = false;
        // this.adjustedOffset = this.props.offsetHeight - FINGER_OFFSET;
        this.newHeight = LOWER_OFFSET_LIMIT - this.props.initialDrawerPosition - DRAWER_HANDLE_HEIGHT;
        this.halfwayPosition = this.props.initialDrawerPosition + ((LOWER_OFFSET_LIMIT - this.props.initialDrawerPosition) / 2);
        this.drawerHeight = LOWER_OFFSET_LIMIT - this.props.initialDrawerPosition;

        this.panGesture = PanResponder.create({
            onMoveShouldSetPanResponder: (evt, gestureState) => {
                // Config.log(5, "DGDraggableView: componentWillMount: onMoveShouldSetPanResponder.");
                // console.log(">>>>>> GESTURE:", gestureState.moveY, " LOCATION:", evt.nativeEvent.locationY, "PAGE:", evt.nativeEvent.pageY);
                if (this.touched && this.isAValidMovement(gestureState.dx, gestureState.dy)) {
                    // if (gestureState.moveY > this.newHeight) {
                    this.moveDrawerView(gestureState);
                    return true;
                }
            },
            onPanResponderMove: (evt, gestureState) => {
                // console.log(">>>>>> LOCATION:", evt.nativeEvent.locationY, "PAGE:", evt.nativeEvent.pageY);
                this.moveDrawerView(gestureState);
            },
            onPanResponderRelease: (evt, gestureState) => {
                this.moveFinished(gestureState);
                // this.setState({ moving: false, });
            },
        });
    }

    isAValidMovement = (distanceX, distanceY) => {
        const moveTravelledFarEnough = Math.abs(distanceY) > Math.abs(distanceX) && Math.abs(distanceY) > 2;
        // Config.log(5, "DGDraggableView: isAValidMovement: distanceY:", distanceY, "moveTravelledFarEnough:", moveTravelledFarEnough);
        return moveTravelledFarEnough;
    }

    moveDrawerView(gestureState) {
        // Config.log(5, "DGDraggableView: moveDrawerView.");
        if (!this.drawerView) return;

        //Here, I'm subtracting %5 of screen size from edge drawer position to be closer as possible to finger location when dragging the drawer view
        // var position = gestureState.moveY - SCREEN_HEIGHT * 0.05;
        let position = gestureState.moveY;

        this.onUpdatePosition(position);
    }

    moveFinished(gestureState) {
        // Config.log(5, "DGDraggableView: moveFinished.");
        if (!this.drawerView) return;
        // this.startAnimation(gestureState.vy, gestureState.moveY, this.state.initialPosition, gestureState.stateId, this.state.finalPosition);
        let isGoingToUp = (gestureState.vy < 0);
        this.props.onRelease && this.props.onRelease(isGoingToUp);

        let position = gestureState.moveY;
        // Config.log(5, "DGDraggableView: moveFinis261hed: position:", position, "this.halfwayPosition:", this.halfwayPosition);
        if (position > this.halfwayPosition) {
            this.newHeight = LOWER_OFFSET_LIMIT - this.props.initialDrawerPosition - DRAWER_HANDLE_HEIGHT;
            // this.state.translationValue.setValue(this.newHeight);
            Animated.timing(this.state.translationValue, {
                toValue: this.newHeight,
                duration: 100,
            }).start();
        }
        else {
            // this.state.translationValue.setValue(0);
            Animated.timing(this.state.translationValue, {
                toValue: 0,
                duration: 100,
            }).start();
        }
    }

    // startAnimation = (velocityY, positionY, initialPosition, id, finalPosition) => {
    //     // console.log('creating animation ');
    //     var isGoingToUp = (velocityY < 0) ? true : false;
    //     // var speed = Math.abs(velocityY);
    //     // var currentPosition = Math.abs(positionY / SCREEN_HEIGHT);
    //     var endPosition = isGoingToUp ? finalPosition + 50 : initialPosition + 50;

    //     var position = new Animated.Value(positionY);
    //     position.removeAllListeners();

    //     // console.log('configuration : '+endPosition)
    //     Animated.timing(position, {
    //         toValue: endPosition,
    //         tension: 30,
    //         friction: 0,
    //         // easing:Easing.elastic,
    //         velocity: velocityY
    //     }).start();

    //     // position.addListener((position) => { console.log('position by', position, endPosition); });
    //     position.addListener((position) => {
    //         if (!this.drawerView) return;
    //         this.onUpdatePosition(position.value);
    //     });
    // }

    onUpdatePosition(inPosition) {
        // Config.log(5, "DGDraggableView: onUpdatePosition: inPosition:", inPosition, "LOWER_OFFSET_LIMIT:", LOWER_OFFSET_LIMIT);
        // position = position - 50;
        // inPosition = inPosition - this.props.offsetHeight;

        // Config.log(5, "DGDraggableView: onUpdatePosition: inPosition:", inPosition, "this.props.initialDrawerPosition:", this.props.initialDrawerPosition);
        if (
            (this.props.allowHigherThanInitial && inPosition < (this.props.initialDrawerPosition) && inPosition > this.props.offsetHeight)
            || (this.props.allowLowerThanInitial && inPosition > (this.props.initialDrawerPosition) && inPosition < (LOWER_OFFSET_LIMIT - DRAWER_HANDLE_HEIGHT))
        ) {
            const newPosition = inPosition - this.props.initialDrawerPosition;
            // Config.log(5, "DGDraggableView: onUpdatePosition: newPosition:", newPosition);
            // this.state.position.setValue(inPosition);  // setValue is for Animated components, to skip animations.
            // // this.setState({ containerHeight: inPosition, });
            // const newHeight = UPPER_SCREEN_HEIGHT - inPosition - FINGER_OFFSET;
            // Config.log(5, "DGDraggableView: onUpdatePosition: inPosition:", inPosition, "newHeight:", newHeight);
            // this.state.position.setValue(inPosition - this.props.initialDrawerPosition);
            this.state.translationValue.setValue(newPosition);
        }

        if (this.props.initialDrawerPosition === inPosition) {
            this.props.onInitialPositionReached && this.props.onInitialPositionReached();
        }
    }

    render() {
        const containerView = this.props.renderContainerView ? this.props.renderContainerView() : null;
        const drawerView = this.props.renderDrawerView ? this.props.renderDrawerView() : null;
        // const initDrawerView = this.props.renderInitDrawerView ? this.props.renderInitDrawerView() : null;

        let initDrawerView = null;
        if (typeof this.props.renderInitDrawerView !== 'undefined' && this.props.renderInitDrawerView !== null) {
            initDrawerView = this.props.renderInitDrawerView(this.state.drawerVisible);
        }
        else {
            initDrawerView = (<View style={styles.toggleButtonWrapper}></View>);
        }

        // var drawerPosition = null;
        // var drawerPosition = { top: this.state.position, height: this.drawerHeight, };
        var drawerPosition = { height: this.drawerHeight, transform: [{ translateY: this.state.translationValue }] };
        // const heightOffset = { height: this.state.position };

        return (
            <View style={styles.viewport}>
                <View style={styles.container}>
                    {containerView}
                </View>
                {/* <View style={[styles.container, containerHeight]}>
                    {containerView}
                </View> */}
                {/* <Animated.View style={[styles.drawerWrapper, drawerPosition]} {...this.panGesture.panHandlers}>
                    <TouchableWithoutFeedback
                        onPressIn={() => {
                            Config.log(5, 'touch in');
                            // this.setState({ touched: true });
                            this.touched = true;
                        }}
                        onPressOut={() => {
                            // Config.log(5, 'touch out');
                            // this.setState({ touched: false });
                            this.touched = false;
                        }}>
                        <View style={styles.drawerHandle}>
                            {initDrawerView}
                        </View>
                    </TouchableWithoutFeedback>
                    <View
                        ref={(me) => this.drawerView = me}
                        // style={[drawerPosition, styles.drawer,]}
                        style={styles.drawer}
                    >
                        {drawerView}
                    </View>
                </Animated.View> */}
                {/* <View style={{ flex: 1, height: '100%', width: '100%', position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(255,0,0,0.5)', }} /> */}
            </View>
        );
    }
};


var styles = StyleSheet.create({
    viewport: {
        flex: 1,
        width: '100%',
        position: 'relative',
        // borderWidth: 2, borderColor: 'green',
        // backgroundColor: 'green',
    },
    container: {
        flex: 1,
        // position: 'absolute',
        // top: 0,
        // left: 0,
        // bottom: 100,
        // right: 0,
        // backgroundColor: 'yellow',
    },
    drawerWrapper: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    drawerHandle: {
        // position: 'absolute',
        // bottom: 0,
        height: DRAWER_HANDLE_HEIGHT,
        width: '100%',
        // width: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.whiteOverlay,
        // backgroundColor: 'cyan',
    },
    drawer: {
        flex: 1,
        // width: '100%',
        // height: '100%',
        // position: 'absolute',
        // zIndex: 500,
        // backgroundColor: 'blue',
        // backgroundColor: Styles.colors.backgroundWhite,
    },
    toggleButtonWrapper: {
        width: 180,
        height: 5,
        backgroundColor: Styles.colors.lightBlue2,
    },
});
