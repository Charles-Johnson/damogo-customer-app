import React from 'react';
import {
    TouchableOpacity,
    StyleSheet,
    Alert,
    ViewStyle,
    TextStyle,
} from 'react-native';

// import Config from './Config';
import Styles from './Styles';
import Config from './Config';
import DGText from './DGText';
import Analytics from 'appcenter-analytics';

import ApiConn from '../services/ApiConn';

type Props = {
    store: {
        store_id: number;
        num_favorites: number;
    };
    style: ViewStyle;
    textStyle: TextStyle;
    iconStyle: TextStyle;
    onPress: () => void;
    simpleWord: boolean;
};

type State = { favorite: boolean };

export default class DGFavorites extends React.Component<Props, State> {
    state = {
        favorite: Config.allFavorites.includes(this.props.store.store_id),
    }

    listener = () => {
        this.setState({ favorite: Config.allFavorites.includes(this.props.store.store_id) });
    }

    componentDidMount() {
        Config.addFavoritesListener(this.listener);
    }

    componentWillUnmount() {
        Config.removeFavoritesListener(this.listener);
    }

    onFavoritesPress() {
        Config.log(3, "DGFavorites: onFavoritesPress.");

        if (this.isFavorite()) {

            this.props.store.num_favorites -= 1;  // Decrement the number under the heart.

            ApiConn.removeFavorite(this.props.store.store_id)
                .then((result) => {
                    Config.log(5, "DGFavorites: onFavoritesPress: removeFavorite: SUCCESS.");
                })
                .catch((error) => {
                    Analytics.trackEvent("ERROR: removeFavorite", { "Error": JSON.stringify(error) });
                    Config.log(1, "DGFavorites: onFavoritesPress: removeFavorite: CATCH: error:", error);
                });
        }
        else if (Config.exists('store', this.props)) {

            this.props.store.num_favorites += 1;  // Increment the number under the heart.

            ApiConn.addFavorite(this.props.store.store_id)
                .then((result) => {
                    Config.log(5, "DGFavorites: onFavoritesPress: addFavorite: SUCCESS.");
                })
                .catch((error) => {
                    Analytics.trackEvent("ERROR: addFavorite", { "Error": JSON.stringify(error) });
                    Config.log(1, "DGFavorites: onFavoritesPress: addFavorite: CATCH: error:", error);
                });
        }

        if (Config.exists('onPress', this.props)) this.props.onPress();
    }

    isFavorite = () => this.state.favorite;

    alertLogin() {
        // TODO i18n
        Alert.alert("Please Log In", "Please log in for this feature");
    }
    render() {
        return (
            <TouchableOpacity
                {...this.props}
                style={[styles.wrapper, this.props.style]}
                onPress={() => Config.sessionToken ? this.onFavoritesPress() : this.alertLogin()}>
                <DGText style={[styles.icon, (this.isFavorite() ? styles.iconFilled : null), this.props.iconStyle]}>{'\uf004'}</DGText>
                {this.props.simpleWord ?
                    <DGText style={[styles.text, this.props.textStyle]}>{this.isFavorite() ? Config.i18n('following') : Config.i18n('follow')}</DGText> :
                    <DGText style={[styles.text, this.props.textStyle]}>{this.props.store.num_favorites}</DGText>}
            </TouchableOpacity >
        );
    }
}

const styles = StyleSheet.create({
    wrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        fontFamily: Styles.fonts.awesomeRegular,
        fontSize: 22,
        color: Styles.colors.brightRed,
        marginHorizontal: 5,
    },
    iconFilled: {
        fontFamily: Styles.fonts.awesomeSolid,
    },
    text: {
        color: Styles.colors.brightRed,
        fontSize: 12,
    },
});