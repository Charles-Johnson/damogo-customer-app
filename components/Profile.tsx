import React from 'react'
import {
  StyleSheet,
  View,
  ScrollView,
  Dimensions,
  Alert,
  BackHandler
} from 'react-native'

import Analytics from 'appcenter-analytics'

import Config from './common/Config'
import Styles from './common/Styles'
import Header from './common/Header'
import LoadingPopup from './common/LoadingPopup'
import DGTextInput from './common/DGTextInput'
import DGButton from './common/DGButton'

import ApiConn from './services/ApiConn'
import {RouteProp, CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {MoreParamList, TabNavParamList, MainStackParamList} from '../App'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'

type Props = {
  navigation: CompositeNavigationProp<
    StackNavigationProp<MoreParamList, 'Profile'>,
    CompositeNavigationProp<
      BottomTabNavigationProp<TabNavParamList>,
      StackNavigationProp<MainStackParamList>
    >
  >
  route: RouteProp<MoreParamList, 'Profile'>
}

type State = {
  refreshing: boolean
  name?: string
  phone?: string
  image_path?: string
}

export default class Profile extends React.Component<Props, State> {
  static navigationOptions = {header: null}
  changesMade: boolean
  constructor(props: Props) {
    super(props)

    this.state = {
      // Fill with values from Config.
      name: (Config.profile && Config.profile.name) || undefined,
      phone: (Config.profile && Config.profile.phone) || undefined,
      image_path: (Config.profile && Config.profile.image_path) || undefined,

      refreshing: false // For spinner while saving template.
    }

    this.changesMade = false
  }

  componentDidMount() {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackPress)
  }

  componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress)
  }

  handleBackPress = () => {
    // Need to use the arrow here, as it is passed for both adding and removing as an event handler.
    Config.log(3, 'Profile: backPressed.')

    Config.log(5, 'Profile: backPressed: this.changesMade:', this.changesMade)
    if (this.changesMade) {
      Alert.alert(
        Config.i18n('alertChangesMadeTitle'),
        Config.i18n('alertChangesMadeText'),
        [
          {
            text: Config.i18n('alertDiscard'),
            onPress: () => {
              Config.log(5, 'Profile: handleBackPress: Cancelled.')
              this.props.navigation.goBack()
            },
            style: 'cancel'
          },
          {
            text: Config.i18n('alertSave'),
            onPress: async () => {
              Config.log(5, 'Profile: handleBackPress: Saving!')
              this.saveProfilePressed()
            }
          }
        ]
      )
    } else {
      this.props.navigation.goBack()
    }

    return true // Need this for the BackHandler to not propagate.
  }

  handleNewPic(inPic: {uri: string; fileName: string}) {
    Config.log(5, 'Profile: handleNewPic: inPic:', inPic)

    this.changesMade = true

    ApiConn.sendPic(inPic)
      .then(results => {
        Config.log(
          5,
          'Profile: changeImage: SUCCESS. New image URL: ',
          (results as string[])[0]
        )

        this.setState({
          refreshing: false,
          image_path: (results as string[])[0]
        })

        // this.props.navigation.goBack();  // Go back to the template list!
        // ApiConn.getListOfTemplates();  // Force new list of templates!
      })
      .catch(error => {
        // this.setState({ refreshing: false, });
        Analytics.trackEvent('ERROR', {changeImage: JSON.stringify(error)})
        Config.log(1, 'Profile: changeImage: ERROR:', error)
      })
  }

  saveProfilePressed = () => {
    Config.log(5, 'Profile: saveProfilePressed: this.state:', this.state)

    this.setState({refreshing: true}) // Start the spinner!

    if (this.changesMade) {
      ApiConn.updateProfile(this.state)
        .then(() => {
          this.setState({refreshing: false}) // Stop the spinner!
          Alert.alert(
            Config.i18n('alertProfileSavedTitle'),
            Config.i18n('alertProfileSavedText')
          )
          // this.props.navigation.navigate("Splash");
          this.props.navigation.navigate('Splash')
        })
        .catch(error => {
          Analytics.trackEvent('ERROR', {
            'saveProfilePressed: updateStoreProfile': JSON.stringify(error)
          })
          Config.log(
            1,
            'Profile: saveProfilePressed: updateStoreProfile: CATCH: ERROR:',
            error
          )
          this.changesMade = false // No changes made dont let it try to update profile next time. Otherwise infinite loop if you change and change back to original one.
          this.setState({refreshing: false}) // Stop the spinner!
          Alert.alert(
            Config.i18n('alertNoChangesTitle'),
            Config.i18n('alertNoChangesText')
          )
        })
    } else {
      this.setState({refreshing: false})
    }
  }

  render() {
    Config.log(
      5,
      'Profile: render: Config:',
      Config,
      'this.state:',
      this.state,
      'changesMade: ',
      this.changesMade
    )

    let loadingIcon = null
    if (this.state.refreshing) {
      loadingIcon = <LoadingPopup />
    }

    const thisName = this.props.route.params.name
    Config.log(5, 'Profile: render: thisName:', thisName)

    let thisPic = Config.images.logoGreyBlue
    if (this.state.image_path !== '' && this.state.image_path !== null) {
      thisPic = {uri: Config.apiUrl + this.state.image_path}
    } else if (Config.profile && Config.profile.image_path) {
      thisPic = {uri: Config.apiUrl + Config.profile.image_path}
    }
    Config.log(5, 'Profile: render: thisPic:', thisPic)

    // Need to use Dimensions for the ScrollView crappiness.
    const fullWidth = Dimensions.get('window').width //full width

    return (
      <View style={Styles.common.mainContainer}>
        <Header
          title={thisName}
          left={{icon: '\uf053', onPress: this.handleBackPress}}
          navigation={undefined}
        />
        <ScrollView contentContainerStyle={{flexGrow: 1, width: fullWidth}}>
          <View style={Styles.common.mainBody}>
            <View style={styles.inputsWrapper}>
              <DGTextInput
                style={styles.inputText}
                placeholder={Config.i18n('placeholderName')}
                onChangeText={(inStr: string) => {
                  this.changesMade = true
                  this.setState({name: inStr})
                }}
                value={this.state.name}
                icon={'\uf2bb'}
                autoCapitalize="words"
                textContentType="name"
                maxLength={45}
              />
              {/* <DGTextInput
                                style={styles.inputText}
                                placeholder={Config.i18n("placeholderPhone")}
                                onChangeText={(inStr) => { this.changesMade = true; this.setState({ phone: inStr }); }}
                                value={this.state.phone}
                                keyboardType="numeric"
                                icon={'\uf095'}
                                textContentType='telephoneNumber'
                                maxLength={20}
                            /> */}
              <DGButton
                style={styles.buttonWrapper}
                text={Config.i18n('buttonSaveProfile')}
                onPress={this.saveProfilePressed}
              />
            </View>
          </View>
        </ScrollView>
        {loadingIcon}
      </View>
      //</KeyboardAvoidingView>
    )
  }
}

const styles = StyleSheet.create({
  // mainContainer: { flex: 0, },  // Flex values screw up KeyboardAvoidingViews.
  // mainBody: { flex: 0, },  // Flex values screw up KeyboardAvoidingViews.

  inputsWrapper: {
    width: '100%',
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 50
  },
  inputLabel: {},
  inputText: {
    width: 250
  },
  buttonWrapper: {
    marginTop: 20,
    width: 200
  }
})
