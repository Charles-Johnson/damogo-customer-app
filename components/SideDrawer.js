import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    ScrollView,
    Text,
    Image,
} from 'react-native';

// import { DrawerItems } from 'react-navigation';

import Styles from './common/Styles';
import Config from './common/Config';
import DGText from './common/DGText';


export default class SideDrawer extends React.Component {

    drawerIcons = {
        // OffersTabs: '\uf00b',
        Settings: '\uf013',
        ReorderSupplies: '\uf48b',
        SuppliesOrderHistory: '\uf46d',
        CustomerSupport: '\uf590',
        HowToUse: '\uf51c',
        Faq: '\uf059',
        AboutDamogo: '\uf05a',
        TermsConditions: '\uf058',
        PrivacyPolicy: '\uf3ed',
        SignOut: '\uf2f5',
    };

    // For doing any navigation from sub-menus, this will make sure the Drawer is reset back to the outer items.
    gotoDrawerRoute(inRoute, inName) {
        this.props.navigation.navigate(inRoute, { name: inName, });
    }

    renderDrawerItems = () => {
        let allItems = [];
        for (let i = 0; i < inItems.length; i++) {
            let thisKey = inItems[i].key;
            let thisName = thisKey;
            if (Config.exists('descriptors', this.props)
                && Config.exists(thisKey, this.props.descriptors)
                && Config.exists('options', this.props.descriptors[thisKey])
                && Config.exists('descriptors', this.props.descriptors[thisKey].options)
            ) {
                this.props.descriptors[thisKey].options.drawerLabel
            }
            let thisIcon = null;
            if (Config.exists(thisKey, this.drawerIcons)) thisIcon = this.drawerIcons[thisKey];

            allItems.push(thisIcon, thisName);
        }

        return allItems;
    }

    renderDrawerItem(inName) {
        let thisName = inName;
        if (Config.exists('descriptors', this.props)
            && Config.exists(inName, this.props.descriptors)
            && Config.exists('options', this.props.descriptors[inName])
            && Config.exists('drawerLabel', this.props.descriptors[inName].options)
        ) {
            thisName = this.props.descriptors[inName].options.drawerLabel
        }

        let thisIcon = null;
        if (Config.exists(inName, this.drawerIcons)) thisIcon = this.drawerIcons[inName];

        return (
            <TouchableOpacity style={styles.drawerItemWrapper} onPress={() => this.gotoDrawerRoute(inName, Config.i18n(thisName))}>
                <View style={styles.drawerItemIconWrapper}>
                    <Text style={styles.drawerItemIcon}>{thisIcon}</Text>
                </View>
                <Text style={styles.drawerItemText}>{Config.i18n(thisName)}</Text>
            </TouchableOpacity>
        );
    }

    render() {
        // Config.log(5, "SideDrawer: render: this.props:", this.props);

        let profilePic = Config.images.noFoodPic;
        if (Config.exists("image_path") && Config.image_path !== null && Config.image_path !== "") profilePic = { uri: Config.apiUrl + Config.image_path };

        let editLink = () => { Config.log(5, "SideDrawer: render: editLink: blank!"); this.props.navigation.navigate("Login"); };
        let profileName = Config.i18n("drawerGuestName");
        let profileEmail = Config.i18n("drawerGuestEmail")
        if (Config.exists("email") && Config.name !== "") {
            editLink = () => this.gotoDrawerRoute("Profile", Config.i18n("drawerItemProfile"));
            profileName = Config.name;
            profileEmail = Config.email;
        }

        return (
            <View style={styles.mainWrapper}>
                <TouchableOpacity style={styles.profileWrapper} onPress={editLink}>
                    <Image style={styles.avatarPic} resizeMode='cover' source={profilePic} />
                    <View style={styles.profileInfoWrapper}>
                        <View style={styles.profileInfo}>
                            <Text style={styles.profileName}>{profileName}</Text>
                            <Text style={styles.profileOthers}>{profileEmail}</Text>
                            {(Config.phone !== "") ? (<Text style={styles.profileOthers}>{Config.phone}</Text>) : null}
                        </View>
                        <View style={styles.profileEditWrapper}>
                            <Text style={styles.profileEditIcon}>{'\uf303'}</Text>
                        </View>
                    </View>
                </TouchableOpacity>
                <View style={styles.drawerAllItemsWrapper}>
                    <ScrollView contentContainerStyle={{ flexGrow: 1, }}>
                        <View style={styles.upperDrawers}>
                            {/* {this.renderDrawerItem('OffersTabs')} */}
                            {this.renderDrawerItem('Settings')}
                            {this.renderDrawerItem('CustomerSupport')}
                            {this.renderDrawerItem('HowToUse')}
                            {this.renderDrawerItem('Faq')}
                            {this.renderDrawerItem('AboutDamogo')}
                            {this.renderDrawerItem('TermsConditions')}
                            {this.renderDrawerItem('PrivacyPolicy')}
                        </View>
                        <View style={styles.lowerDrawers}>
                            {this.renderDrawerItem('SignOut')}
                        </View>
                        <View style={styles.versionWrapper}>
                            <DGText style={styles.versionText}>{Config.versionNum}</DGText>
                        </View>
                    </ScrollView>
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    mainWrapper: {
        flex: 1,
        backgroundColor: Styles.colors.lightBlue1,
    },
    profileWrapper: {
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: Styles.colors.backgroundBlue,
        // borderWidth: 1, borderColor: 'red',
    },
    avatarPic: {
        position: 'absolute',
        zIndex: 100,
        width: '100%',
        height: '100%',
        // borderWidth: 2, borderColor: Styles.colors.darkGrey,
    },
    profileInfoWrapper: {
        position: 'absolute',
        zIndex: 200,
        bottom: 0,
        left: 0,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: Styles.colors.profileOverlay,
        // backgroundColor: 'rgba(0, 255, 0, 0.75)',
        // borderWidth: 1, borderColor: 'red',
    },
    profileInfo: {
        width: '100%',
        // borderWidth: 1, borderColor: 'green',
    },
    profileName: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 22,
        color: Styles.colors.textWhite,
        // borderWidth: 1, borderColor: 'green',
    },
    profileOthers: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 14,
        color: Styles.colors.textWhite,
    },
    profileOpenWrapper: {
        // width: '100%',
        flexDirection: 'row',
        // justifyContent: 'space-between',
        // borderWidth: 1, borderColor: 'green',
    },
    profileOpenMarginRight: {
        marginRight: 10,
    },
    profileEditWrapper: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        right: 25,
        bottom: 25,
        // borderTopLeftRadius: 5,
        // backgroundColor: Styles.colors.medBlue1,
    },
    profileEditIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 16,
        color: Styles.colors.textWhite,
    },
    drawerAllItemsWrapper: {
        flex: 1,
        marginTop: 10,
        marginHorizontal: 20,
        // borderWidth: 1, borderColor: 'red',
    },
    upperDrawers: {},
    drawerItemWrapper: {
        flexDirection: 'row',
        marginVertical: 7,
        // borderWidth: 1, borderColor: 'black',
    },
    drawerItemIconWrapper: {
        width: 30,
        justifyContent: 'center',
        alignItems: 'center',
        // borderWidth: 1, borderColor: 'green',
    },
    drawerItemIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 15,
        color: Styles.colors.textWhite,
    },
    drawerItemText: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 18,
        color: Styles.colors.textWhite,
        marginLeft: 20,
    },
    lowerDrawers: {
        flex: 1,
        flexGrow: 1,
        justifyContent: 'flex-end',
        paddingBottom: 20,
        // borderWidth: 1, borderColor: 'green',
    },
    versionWrapper: {
        position: 'absolute',
        bottom: 10,
        right: 5,
    },
    versionText: {
        fontSize: 10,
    },
});