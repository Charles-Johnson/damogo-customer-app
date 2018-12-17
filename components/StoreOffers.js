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
import FilterModal from './common/FilterModal';

import ApiConn from './services/ApiConn';

export default class StoreOffers extends React.Component {
    state = {
        refreshing: false,
        refreshToggle: false,
    }

    thisStoreId = this.props.navigation.state.params.store_id;

    componentDidMount() {
        Config.log(3, "StoreOffers: componentDidMount.");

        // Get templates from API server from beginning.
        this.refreshList();
    }

    refreshList() {
        Config.log(3, "StoreOffers: componentDidMount.");

        // ApiConn
    }

    render() {
        Config.log(3, "StoreOffers: componentDidMount.");

        return (
            <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                <Header style={styles.headerText}
                    left="back"
                    title="REPLACE"
                    right={{
                        icon: '\uf1e0',
                        onPress: () => { Config.log(3, "StoreOffers: render: Header: right icon pressed."); },
                    }}
                />
                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    {(this.state.filterVisible) ? (
                        <FilterModal
                            filters={this.allFilters}
                            onClose={(inFilters) => this.closeFilter(inFilters)}
                        />
                    ) : null}
                    {/* <FlatList
                        style={styles.flatList}
                        data={Config.allOffers}
                        renderItem={(item) => this.renderListItem(item)}
                        keyExtractor={(item, index) => index.toString()}
                        extraData={this.state.refreshToggle}  // Have the FlatList watch this for refresh.
                        onRefresh={() => this.refreshList()}  // For pull-down refreshing.
                        refreshing={this.state.refreshing}
                        numColumns={2}
                    /> */}
                </View>
            </View >
        );
    }
}

const styles = StyleSheet.create({
});