import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';
import { StackActions } from 'react-navigation';

import Config from './Config';
import Styles from './Styles';

import { withNavigation } from 'react-navigation';

class Header extends React.Component {

    renderNavIcon(iconUnicode, iconClickHandler, right) {
        // Determine what side to put the icon on.
        let side = { left: 0, };
        if (typeof right !== 'undefined' && right !== null && right) { side = { right: 0, }; }  // If on right.

        return (
            <TouchableOpacity
                onPress={() => iconClickHandler(null)}  // Need to use an empty parameter to make goBack() happy.
                style={{
                    height: '100%',
                    width: 60,
                    // marginLeft: 10,
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'absolute',
                    // borderWidth: 1, borderColor: 'red',
                    ...side,
                }}
            >
                <Text style={{
                    fontFamily: Styles.fonts.awesomeSolid,
                    fontSize: 18,
                    color: Styles.colors.textBlue,
                }} >{iconUnicode}</Text>
            </TouchableOpacity>
        )
    };

    render() {
        // Icon on the left side.
        let leftIcon = null;

        // if (Config.exists('navigation', this.props)) {  // First check if the icon can do anything. If it can't, I don't want to display it.
        if (Config.exists('left', this.props)) {  // Then see if one was requested.
            if (this.props.left === 'back') { leftIcon = this.renderNavIcon('\uf053', this.props.navigation.goBack); }
            else if (this.props.left === 'drawer') { leftIcon = this.renderNavIcon('\uf0c9', this.props.navigation.openDrawer); }
        }
        // }
        // else Config.log(1, "Header: pressed: ERROR: The menu can not open the drawer, most likely because a reference to the navigation was not passed in.");

        // Icon on the right side.
        let rightIcon = null;

        if (Config.exists('right', this.props)) {  // Then see if one was requested.
            rightIcon = this.renderNavIcon(this.props.right.icon, this.props.right.onPress, true);
        }

        let titleSection = null;
        if (typeof this.props.title === 'function') {  // If the title is provided by a custom callback, for complex header titles. (eg. Search TextInput)
            titleSection = this.props.title();
        }
        else {
            titleSection = (
                <Text style={{
                    fontFamily: Styles.fonts.mainFontRegular,
                    color: Styles.colors.textBlue,
                    fontSize: 25,
                }}>{this.props.title}</Text>);
        }

        return (
            <View style={{
                width: '100%',
                backgroundColor: Styles.colors.backgroundWhite,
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
                    {titleSection}
                    {rightIcon}
                </View>
                {Config.exists('addUnderHeader', this.props) ? this.props.addUnderHeader : null}
            </View>
        )
    }
}

export default withNavigation(Header);