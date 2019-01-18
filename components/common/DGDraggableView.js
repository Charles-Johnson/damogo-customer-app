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
} from 'react-native';
import Config from './Config';
import Styles from './Styles';

// var TENSION = 800;
// var FRICTION = 90;
const SCREEN_HEIGHT = Dimensions.get('window').height;

export default class DGDraggableView extends Component {
    constructor(props) {
        super(props);

        this.state = {
            // touched: false,
            // moving: false,
            // position: new Animated.Value(this.props.initialDrawerPosition - this.props.offsetHeight),
            // containerHeight: this.props.initialDrawerPosition - this.props.offsetHeight,
            containerHeight: new Animated.Value(this.props.initialDrawerPosition - this.props.offsetHeight),
        };

        this.touched = false;
    }

    componentWillMount() {
        this._panGesture = PanResponder.create({
            onMoveShouldSetPanResponder: (evt, gestureState) => {
                // Config.log(5, "DGDraggableView: componentWillMount: onMoveShouldSetPanResponder.");
                if (this.touched && this.isAValidMovement(gestureState.dx, gestureState.dy)) {
                    this.moveDrawerView(gestureState);
                    return true;
                }
            },
            onPanResponderMove: (evt, gestureState) => {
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
        Config.log(5, "DGDraggableView: isAValidMovement: distanceY:", distanceY, "moveTravelledFarEnough:", moveTravelledFarEnough);
        return moveTravelledFarEnough;
    }

    moveDrawerView(gestureState) {
        // Config.log(5, "DGDraggableView: moveDrawerView.");
        if (!this.drawerView) return;

        //Here, I'm subtracting %5 of screen size from edge drawer position to be closer as possible to finger location when dragging the drawer view
        // var position = gestureState.moveY - SCREEN_HEIGHT * 0.05;
        var position = gestureState.moveY;

        this.onUpdatePosition(position);
    }

    moveFinished(gestureState) {
        if (!this.drawerView) return;
        // this.startAnimation(gestureState.vy, gestureState.moveY, this.state.initialPosition, gestureState.stateId, this.state.finalPosition);
        let isGoingToUp = (gestureState.vy < 0);
        this.props.onRelease && this.props.onRelease(isGoingToUp);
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
        // position = position - 50;
        inPosition = inPosition - this.props.offsetHeight;

        // Config.log(5, "DGDraggableView: onUpdatePosition: inPosition:", inPosition, "this.props.initialDrawerPosition:", this.props.initialDrawerPosition);
        if (
            (this.props.allowHigherThanInitial && inPosition < (this.props.initialDrawerPosition - this.props.offsetHeight))
            || (this.props.allowLowerThanInitial && inPosition > (this.props.initialDrawerPosition - this.props.offsetHeight))
        ) {
            // this.state.position.setValue(inPosition);  // setValue is for Animated components, to skip animations.
            // this.setState({ containerHeight: inPosition, });
            this.state.containerHeight.setValue(inPosition);
        }

        if (this.props.initialDrawerPosition === inPosition) {
            this.props.onInitialPositionReached && this.props.onInitialPositionReached();
        }
    }

    render() {
        const containerView = this.props.renderContainerView ? this.props.renderContainerView() : null;
        const drawerView = this.props.renderDrawerView ? this.props.renderDrawerView() : null;
        const initDrawerView = this.props.renderInitDrawerView ? this.props.renderInitDrawerView() : null;
        // var drawerPosition = { top: this.state.position };
        const containerHeight = { height: this.state.containerHeight };

        return (
            <View style={styles.viewport}>
                <Animated.View style={[styles.container, containerHeight]}>
                    {containerView}
                </Animated.View>
                {/* <View style={[styles.container, containerHeight]}>
                    {containerView}
                </View> */}
                <View
                    style={styles.drawerHandle}
                    {...this._panGesture.panHandlers}
                >
                    <TouchableWithoutFeedback
                        onPressIn={() => {
                            // Config.log(5, 'touch in');
                            // this.setState({ touched: true });
                            this.touched = true;
                        }}
                        onPressOut={() => {
                            // Config.log(5, 'touch out');
                            // this.setState({ touched: false });
                            this.touched = false;
                        }}>
                        {initDrawerView}
                    </TouchableWithoutFeedback>
                </View>
                <View
                    ref={(me) => this.drawerView = me}
                    // style={[drawerPosition, styles.drawer,]}
                    style={styles.drawer}
                >
                    {drawerView}
                </View>
            </View >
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
        // flex: 1,
        // position: 'absolute',
        // top: 0,
        // left: 0,
        // bottom: 100,
        // right: 0,
        // backgroundColor: 'yellow',
    },
    drawerHandle: {
        // position: 'absolute',
        // bottom: 0,
        width: '100%',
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
});