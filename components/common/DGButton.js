import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';

// import Config from './Config';
import Styles from './Styles';

export default class DGButton extends React.Component {
    render() {
        return (
            <TouchableOpacity
                {...this.props}
                style={[styles.buttonWrapper, this.props.style]}
                onPress={this.props.onPress}
            >
                {this.props.loading ? <ActivityIndicator size="small" /> : <Text style={[styles.text, this.props.textStyle]}>{this.props.text}</Text>}
            </TouchableOpacity >
        );
    }
}

const styles = StyleSheet.create({
    buttonWrapper: {
        marginVertical: 20,
        width: 200,
        height: 40,
        justifyContent: "center",
        alignItems: 'center',
        borderRadius: 10,
        backgroundColor: Styles.colors.buttonBackground,
        // borderWidth: 1, borderColor: "black",
    },
    text: {
        fontFamily: Styles.fonts.mainFontBold,
        color: Styles.colors.buttonTextColor,
        fontSize: 16,
    }
});