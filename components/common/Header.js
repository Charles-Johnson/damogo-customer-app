import React from 'react';
import {
    View,
    Image,
    TouchableOpacity,
} from 'react-native';

import Config from './Config';
import Styles from './Styles';
import DGText from './DGText';

import { withNavigation } from 'react-navigation';

class Header extends React.Component {

    renderNavIcon(inIcon, iconClickHandler, right) {
        let thisIcon = null;
        if (typeof inIcon === "string") {
            thisIcon = (
                <DGText style={{
                    fontFamily: Styles.fonts.awesomeSolid,
                    fontSize: 25,
                    color: Styles.colors.headerText,
                }} >
                    {inIcon}
                </DGText>
            );
        }
        else {
            thisIcon = (
                <Image
                    style={{ width: 20, }}
                    resizeMode='contain'
                    source={inIcon}
                />
            );
        }

        // Determine what side to put the icon on.
        let side = { left: 0, };
        if (typeof right !== 'undefined' && right !== null && right) { side = { right: 0, }; }  // If on right.

        return (
            <TouchableOpacity
                onPress={iconClickHandler}
                style={{
                    height: '100%',
                    width: 60,
                    // marginLeft: 10,
                    justifyContent: 'center',
                    alignItems: 'center',
                    // position: 'absolute',
                    // position: 'relative',
                    // borderWidth: 1, borderColor: 'red',
                    ...side,
                }}
            >
                {thisIcon}
            </TouchableOpacity>
        )
    };

    render() {
        // Icon on the left side.
        let leftIcon = null;
        // if (Config.exists('navigation', this.props)) {  // First check if the icon can do anything. If it can't, I don't want to display it.
        if (Config.exists('left', this.props)) {  // Then see if one was requested.
            if (typeof this.props.left === 'string') {
                if (this.props.left === 'back') { leftIcon = this.renderNavIcon('\uf053', () => this.props.navigation.goBack()); }  // For some reason, the goBack needs to be called explicitly.
                else if (this.props.left === 'drawer') { leftIcon = this.renderNavIcon('\uf0c9', this.props.navigation.openDrawer); }
            } else {
                leftIcon = this.renderNavIcon(this.props.left.icon, this.props.left.onPress);
            }
        }
        // }
        // else Config.log(1, "Header: pressed: ERROR: The menu can not open the drawer, most likely because a reference to the navigation was not passed in.");

        // Icon on the right side.
        let rightIcon = null;
        if (Config.exists('right', this.props)) {  // Then see if one was requested.
            rightIcon = this.renderNavIcon(this.props.right.icon, this.props.right.onPress, true);
        }
        else {
            rightIcon = this.renderNavIcon("", () => { }, true);
        }

        let centerTitle = null;
        if (Config.exists('title', this.props)) {
            if (typeof this.props.title === 'string') {
                centerTitle = (
                    <DGText style={[{
                        color: Styles.colors.headerText,
                        fontSize: 20,
                        flex: 1,
                        textAlign: 'center',
                    }, this.props.titleStyle]}>
                        {this.props.title}
                    </DGText>
                );
            }
            else {
                centerTitle = this.props.title;
            }
        }

        return (
            <View style={{
                width: '100%',
                backgroundColor: Styles.colors.headerBackground,
                justifyContent: 'center',
                alignItems: 'center',
                ...Styles.common.dropShadow,
            }}>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: 50,
                    width: '100%',
                    position: 'relative',
                }}>
                    {leftIcon}
                    {centerTitle}
                    {rightIcon}
                </View>
                {Config.exists('addUnderHeader', this.props) ? this.props.addUnderHeader : null}
            </View>
        )
    }
}

export default withNavigation(Header);