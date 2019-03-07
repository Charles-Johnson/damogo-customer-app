import React from 'react';
import {
    Text,
    StyleSheet,
} from 'react-native';

// import Config from './Config';
import Styles from './Styles';

export default class DGText extends React.Component {
    render() {
        return (
            <Text
                // numberOfLines={1}
                {...this.props}
                style={[styles.text, this.props.style]}>
                {this.props.children}
            </Text>
        );
    }
}

const styles = StyleSheet.create({
    text: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 16,
    },
});