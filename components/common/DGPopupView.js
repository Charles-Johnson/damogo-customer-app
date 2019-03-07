import React, { Component } from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    Text,
    Image,
    View,
    Animated,
    AlertIOS,
    PanResponder,
    Dimensions,
} from 'react-native';
import Config from './Config';
import Styles from './Styles';

export default class DGPopupView extends Component {
    constructor(props) {
        super(props);

        this.state = {
            viewHeight: new Animated.Value(this.props.initialDrawerPosition - this.props.offsetHeight),
            // arrowRotation: new Animated.Value(0),
            drawerVisible: true,
        };
    }

    toggleDrawer() {
        if (!this.drawerView) return;

        // this.state.position.setValue(inPosition);  // setValue is for Animated components, to skip animations.
        let endHeight = 0;
        // let endRotation = 180;
        if (!this.state.drawerVisible) {
            endHeight = this.props.initialDrawerPosition - this.props.offsetHeight;
            // endRotation = 0;
        }

        Animated.parallel([
            Animated.timing(
                this.state.viewHeight,
                {
                    toValue: endHeight,
                    duration: 500,
                }
            ),
            // Animated.timing(
            //     this.state.arrowRotation,
            //     {
            //         toValue: endRotation,
            //         duration: 250,
            //         useNativeDriver: true,
            //     }
            // ),
        ]).start();

        this.setState({ drawerVisible: !this.state.drawerVisible, });
    }

    render() {
        const containerView = this.props.renderContainerView ? this.props.renderContainerView() : null;
        const drawerView = this.props.renderDrawerView ? this.props.renderDrawerView() : null;

        let initDrawerView = null;
        if (typeof this.props.renderInitDrawerView !== 'undefined' && this.props.renderInitDrawerView !== null) {
            initDrawerView = this.props.renderInitDrawerView(this.state.drawerVisible);
        }
        else {
            // New to use interpolation to make rotation work.
            // const newRotate = this.state.arrowRotation.interpolate({
            //     inputRange: [0, 180],
            //     outputRange: ['0deg', '180deg']
            // });
            initDrawerView = (
                <View style={styles.toggleButtonWrapper}>
                    {/* <Animated.Text style={[styles.toggleButtonIcon, { transform: [{ rotate: newRotate }] }]}>{'\uf0ab'}</Animated.Text> */}
                </View>
            );
        }

        const viewHeight = { height: this.state.viewHeight };

        return (
            <View style={styles.viewport}>
                <View style={styles.container}>
                    {containerView}
                </View>
                <View style={styles.drawerWrapper}>
                    <TouchableOpacity style={styles.drawerToggle} onPress={() => { this.toggleDrawer(); }}>
                        {initDrawerView}
                    </TouchableOpacity>
                    <Animated.View
                        ref={(me) => this.drawerView = me}
                        style={[styles.drawer, viewHeight]}
                    >
                        {drawerView}
                    </Animated.View>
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
    drawerToggle: {
        height: 20,
        width: '100%',
        // width: 100,
        justifyContent: 'center',
        alignItems: 'center',
        // borderTopLeftRadius: 20,
        // borderTopRightRadius: 20,
        // justifyContent: 'center',
        // alignItems: 'center',
        // borderWidth: 0.5,
        // borderColor: Styles.colors.darkGrey,
        // backgroundColor: Styles.colors.backgroundBlue,
        backgroundColor: Styles.colors.whiteOverlay,
    },
    toggleButtonWrapper: {
        width: 180,
        height: 5,
        backgroundColor: Styles.colors.lightBlue2,
    },
    // toggleButtonIcon: {
    //     fontFamily: Styles.fonts.awesomeSolid,
    //     fontSize: 20,
    //     color: Styles.colors.textWhite,
    // },
    drawer: {
        flex: 1,
        // width: '100%',
        // height: '100%',
        // position: 'absolute',
        // bottom: 0,
        // zIndex: 500,
        // backgroundColor: 'blue',
        // backgroundColor: Styles.colors.backgroundWhite,
    },
});