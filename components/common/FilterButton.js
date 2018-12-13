import React from 'react';
import {
    Text,
    TouchableOpacity,
} from 'react-native';

import Styles from './Styles';
import Config from './Config';

// Display component for generating filter toggle buttons.
export default class FilterButton extends React.Component {
    render() {
        // Config.log(3, "FilterButton: render.", this.props.custStyle);
        // Defaults.
        let enabledFilter = null;
        let enabledFilterClose = null;
        let closeIcon = "O";

        // If the current state processed is a displayed state.
        if (this.props.enabled) {
            enabledFilter = Styles.common.filterToggleEnabled;
            enabledFilterClose = Styles.common.filterToggleEnabledClose;
            closeIcon = "X";
        }

        // return the JSX snippet!
        return (
            <TouchableOpacity style={[Styles.common.filterToggle, this.props.custStyle, enabledFilter]} onPress={() => this.props.onPress(this.props.value)}>
                <Text style={[Styles.common.filterToggleClose, enabledFilterClose]}>{closeIcon}</Text>
                <Text style={Styles.common.filterToggleText}>{this.props.value}</Text>
            </TouchableOpacity>
        );
    }
}