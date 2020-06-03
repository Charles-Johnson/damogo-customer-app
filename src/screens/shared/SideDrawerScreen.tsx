import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
  Linking,
  Alert,
  Share
} from 'react-native'
import Analytics from 'appcenter-analytics'

import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/components/DGText'
import {StackNavigationProp} from '@react-navigation/stack'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'

type NavigationIconNames =
  | 'Settings'
  | 'CustomerSupport'
  | 'HowToUse'
  | 'Faq'
  | 'AboutDamogo'
  | 'SignOut'

type LinkIconNames = 'TermsConditions' | 'PrivacyPolicy'

const drawerIcons: {[s in LinkIconNames | NavigationIconNames]: string} = {
  // OffersTabs: '\uf00b',
  Settings: '\uf013',
  CustomerSupport: '\uf590',
  HowToUse: '\uf51c',
  Faq: '\uf059',
  AboutDamogo: '\uf05a',
  TermsConditions: '\uf058',
  PrivacyPolicy: '\uf3ed',
  SignOut: '\uf2f5'
}

const drawerLabels = {
  Profile: 'drawerItemProfile',
  Settings: 'drawerItemSettings',
  CustomerSupport: 'drawerItemCustomerSupport',
  HowToUse: 'drawerItemHowToUse',
  Faq: 'drawerItemFaq',
  AboutDamogo: 'drawerItemAbout',
  SignOut: 'drawerItemSignOut',
  TermsConditions: 'drawerItemTermsConditions',
  PrivacyPolicy: 'drawerItemPrivacy'
} as const

type Navigation = CompositeNavigationProp<
  StackNavigationProp<MainStackParamList, 'SideDrawer'>,
  CompositeNavigationProp<
    BottomTabNavigationProp<DamogoTabNavParamList>,
    StackNavigationProp<MainStackParamList>
  >
>

function gotoMoreRoute(
  inRoute:
    | 'Profile'
    | 'Settings'
    | 'CustomerSupport'
    | 'HowToUse'
    | 'Faq'
    | 'AboutDamogo'
    | 'SignOut'
    | 'SideDrawer',
  inName: string,
  navigation: Navigation
) {
  Analytics.trackEvent('More Go To', {To: inName})

  navigation.navigate(inRoute, {name: inName})
}

function gotoLink(inLink: string) {
  Linking.openURL(inLink).catch(error => {
    Alert.alert(
      Config.i18n('alertBadLinkingTitle'),
      Config.i18n('alertBadLinkingText', [inLink])
    )
    Analytics.trackEvent('ERROR', {
      'SideDrawer: gotoLink': JSON.stringify(error)
    })
  })
}

const MoreItem = (inName: NavigationIconNames, navigation: Navigation) => {
  const thisName = drawerLabels[inName]

  let thisIcon = ''
  if (drawerIcons[inName]) {
    thisIcon = drawerIcons[inName]
  }

  return (
    <TouchableOpacity
      style={styles.drawerItemWrapper}
      onPress={() => gotoMoreRoute(inName, Config.i18n(thisName), navigation)}>
      <View style={styles.drawerItemIconWrapper}>
        <DGText style={styles.drawerItemIcon}>{thisIcon}</DGText>
      </View>
      <DGText style={styles.drawerItemText}>{Config.i18n(thisName)}</DGText>
    </TouchableOpacity>
  )
}

const DrawerLink = (inName: LinkIconNames, inLink: string) => {
  const thisName = drawerLabels[inName]

  let thisIcon = ''
  if (drawerIcons[inName]) {
    thisIcon = drawerIcons[inName]
  }

  return (
    <TouchableOpacity
      style={styles.drawerItemWrapper}
      onPress={() => {
        Alert.alert(Config.i18n('regionPickerTitle'), '', [
          {
            text: Config.i18n('alertCancel'),
            onPress: () => {},
            style: 'cancel'
          },
          {
            text: Config.i18n('indonesiaRegion'),
            onPress: () => {
              Linking.openURL(
                `${Config.apiUrl}pdf/Indonesia_cust_${inLink}.pdf`
              )
            }
          },
          {
            text: Config.i18n('koreaRegion'),
            onPress: () => {
              Linking.openURL(`${Config.apiUrl}pdf/Korea_cust_${inLink}.pdf`)
            }
          }
        ])
        // Linking.openURL()
      }}>
      <View style={styles.drawerItemIconWrapper}>
        <DGText style={styles.drawerItemIcon}>{thisIcon}</DGText>
      </View>
      <DGText style={styles.drawerItemText}>{Config.i18n(thisName)}</DGText>
    </TouchableOpacity>
  )
}

// For doing any navigation from sub-menus, this will make sure the Drawer is reset back to the outer items.

const shareApp = async () => {
  Analytics.trackEvent('SideDrawer: shareApp')
  try {
    Share.share({
      message: Config.i18n('shareAppMessage', ['bit.ly/damogo_app'])
    }).then(result => {
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    })
  } catch (error) {
    Analytics.trackEvent('ERROR', {
      'SideDrawer: shareApp': JSON.stringify(error)
    })
  }
}

export const SideDrawer = (props: {navigation: Navigation}) => {
  // Config.log(5, "SideDrawer: render: this.props:", this.props);

  const [profilePic, profileName, profileEmail, editLink] = Config.profile
    ? [
        Config.profile.image_path
          ? {uri: Config.apiUrl + Config.profile.image_path}
          : Config.images.logoGreyBlue,
        Config.profile.name,
        Config.profile.email,
        () =>
          gotoMoreRoute(
            'Profile',
            Config.i18n('drawerItemProfile'),
            props.navigation
          )
      ]
    : [
        Config.images.logoGreyBlue,
        Config.i18n('drawerGuestName'),
        Config.i18n('drawerGuestEmail'),
        () => {
          Config.log(5, 'SideDrawer: render: editLink: blank!')
          props.navigation.navigate('Login')
        }
      ]

  return (
    <View style={styles.mainWrapper}>
      <TouchableOpacity style={styles.profileWrapper} onPress={editLink}>
        <Image
          style={styles.avatarPic}
          resizeMode="cover"
          source={profilePic}
        />
        <View style={styles.profileInfoWrapper}>
          <View style={styles.profileInfo}>
            {profileName && (
              <DGText style={styles.profileName}>{profileName}</DGText>
            )}
            {profileEmail && (
              <DGText style={styles.profileOthers}>{profileEmail}</DGText>
            )}
            {Config.profile && Config.profile.phone ? (
              <DGText style={styles.profileOthers}>
                {Config.profile.phone}
              </DGText>
            ) : null}
          </View>
          <View style={styles.profileEditWrapper}>
            <DGText style={styles.profileEditIcon}>{'\uf303'}</DGText>
          </View>
        </View>
      </TouchableOpacity>
      <View style={styles.drawerAllItemsWrapper}>
        <ScrollView contentContainerStyle={{flexGrow: 1}}>
          <View style={styles.upperDrawers}>
            {/* {this.renderDrawerItem('OffersTabs')} */}
            {MoreItem('Settings', props.navigation)}
            {MoreItem('CustomerSupport', props.navigation)}
            {MoreItem('HowToUse', props.navigation)}
            {MoreItem('Faq', props.navigation)}
            {MoreItem('AboutDamogo', props.navigation)}
            {DrawerLink('TermsConditions', 'TC')}
            {DrawerLink('PrivacyPolicy', 'PP')}

            <TouchableOpacity
              style={styles.drawerItemWrapper}
              onPress={shareApp}>
              <View style={styles.drawerItemIconWrapper}>
                <DGText style={styles.drawerItemIcon}>{'\uf1e0'}</DGText>
              </View>
              <DGText style={styles.drawerItemText}>
                {Config.i18n('drawerItemShare')}
              </DGText>
            </TouchableOpacity>
          </View>
          <View style={styles.linkDrawers}>
            <DGText style={styles.linkDrawersTitle}>
              {Config.i18n('drawerSNSTitle')}
            </DGText>
            <TouchableOpacity
              style={styles.snsLinkWrapper}
              onPress={() => {
                gotoLink(Config.i18n('linkSNSFacebook'))
              }}>
              <DGText style={styles.snsLink}>{'\uf082'}</DGText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.snsLinkWrapper}
              onPress={() => {
                gotoLink(Config.i18n('linkSNSInstagram'))
              }}>
              <DGText style={styles.snsLink}>{'\uf16d'}</DGText>
            </TouchableOpacity>
          </View>
          <View style={styles.lowerDrawers}>
            <TouchableOpacity
              style={styles.drawerItemWrapper}
              onPress={() =>
                Config.profile
                  ? gotoMoreRoute(
                      'SignOut',
                      Config.i18n('drawerItemSignOut'),
                      props.navigation
                    )
                  : props.navigation.navigate('Login')
              }>
              <View style={styles.drawerItemIconWrapper}>
                <DGText style={styles.drawerItemIcon}>
                  {drawerIcons.SignOut}
                </DGText>
              </View>
              <DGText style={styles.drawerItemText}>
                {Config.profile
                  ? Config.i18n('drawerItemSignOut')
                  : Config.i18n('buttonSignin')}
              </DGText>
            </TouchableOpacity>
          </View>
          <View style={styles.versionWrapper}>
            <DGText style={styles.versionText}>{Config.versionNum}</DGText>
          </View>
        </ScrollView>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: Styles.colors.lightBlue1
  },
  profileWrapper: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: Styles.colors.backgroundBlue,
    // borderWidth: 1, borderColor: 'red',
  },
  avatarPic: {
    position: 'absolute',
    zIndex: 100,
    width: '100%',
    height: '100%'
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
    backgroundColor: Styles.colors.profileOverlay
    // backgroundColor: 'rgba(0, 255, 0, 0.75)',
    // borderWidth: 1, borderColor: 'red',
  },
  profileInfo: {
    width: '100%'
    // borderWidth: 1, borderColor: 'green',
  },
  profileName: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 22,
    color: Styles.colors.textWhite
    // borderWidth: 1, borderColor: 'green',
  },
  profileOthers: {
    fontSize: 14,
    color: Styles.colors.textWhite
  },
  profileOpenWrapper: {
    // width: '100%',
    flexDirection: 'row'
    // justifyContent: 'space-between',
    // borderWidth: 1, borderColor: 'green',
  },
  profileOpenMarginRight: {
    marginRight: 10
  },
  profileEditWrapper: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    right: 25,
    bottom: 25
    // borderTopLeftRadius: 5,
    // backgroundColor: Styles.colors.medBlue1,
  },
  profileEditIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 16,
    color: Styles.colors.textWhite
  },
  drawerAllItemsWrapper: {
    flex: 1,
    marginTop: 10,
    marginHorizontal: 20
    // borderWidth: 1, borderColor: 'red',
  },
  upperDrawers: {},
  drawerItemWrapper: {
    flexDirection: 'row',
    marginVertical: 7
    // borderWidth: 1, borderColor: 'black',
  },
  drawerItemIconWrapper: {
    width: 30,
    justifyContent: 'center',
    alignItems: 'center'
    // borderWidth: 1, borderColor: 'green',
  },
  drawerItemIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 15,
    color: Styles.colors.textWhite
  },
  drawerItemText: {
    // fontSize: 18,
    color: Styles.colors.textWhite,
    marginLeft: 20
  },
  linkDrawers: {
    marginTop: 20,
    flexDirection: 'row'
  },
  linkDrawersTitle: {
    color: Styles.colors.textWhite,
    marginRight: 20
  },
  snsLinkWrapper: {
    marginHorizontal: 10
  },
  snsLink: {
    fontFamily: Styles.fonts.awesomeBrands,
    fontSize: 30,
    color: Styles.colors.textWhite
  },
  lowerDrawers: {
    flex: 1,
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingBottom: 20
    // borderWidth: 1, borderColor: 'green',
  },
  versionWrapper: {
    position: 'absolute',
    bottom: 20,
    right: 5
  },
  versionText: {
    fontSize: 10
  }
})
