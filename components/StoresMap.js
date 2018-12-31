import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    FlatList,
    Image,
    Picker,
} from 'react-native';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
// import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import DGFavorites from './common/DGFavorites';
import FilterModal from './common/FilterModal';

import ApiConn from './services/ApiConn';

export default class StoreMap extends React.Component {

}

const styles = StyleSheet.create({
    mainBody: {
        paddingBottom: 0,
    },
});