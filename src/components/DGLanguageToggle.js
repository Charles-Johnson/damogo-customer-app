import React from 'react'
import {StyleSheet, TouchableOpacity, View, Text} from 'react-native'
import Analytics from 'appcenter-analytics'

import Config from '../config/Config'
import Styles from '../config/Styles'
import DGText from './DGText'
import OutsideClickWrapper from './OutsideClickWrapper'
import {scaledSize} from '../damogo-ui/sizeUtils'

const languages = {
  en: 'English',
  ko: '한국어',
  id: 'Bahasa Indonesia'
}
export default class DGLanguageToggle extends React.Component {
  state = {
    dropped: false
  }

  toggleLanguage(l) {
    this.setState({dropped: false})
    Config.log(5, 'DGLanguageToggle: toggleLanguage.')

    Config.setLanguage(l)
      .then(() => {
        if (this.props.onToggle) {
          this.props.onToggle()
        }
        // Config.mainNavigation.reset([NavigationActions.navigate({ routeName: "SplashScreen" })], 0);
      })
      .catch(error => {
        Analytics.trackEvent('ERROR', {toggleLanguage: JSON.stringify(error)})
        Config.log(5, 'Config: toggleLanguage: error:', error)
      })
  }

  render() {
    const {blueMedMain, greyMed4} = Styles.colors

    return (
      <OutsideClickWrapper
        visible={this.state.dropped}
        onOutsideClick={() => this.setState({dropped: false})}>
        <View style={styles.langWrapper}>
          <TouchableOpacity
            onPress={() =>
              this.setState(({dropped: prev}) => ({dropped: !prev}))
            }>
            <Text style={[styles.selectedLangWrapper]}>
              <DGText style={styles.selectedLang}>
                {languages[Config.lang]}
              </DGText>
              <DGText
                style={{
                  fontFamily: Styles.fonts.awesomeSolid,
                  color: greyMed4
                }}>
                {' \uf0dd'}
              </DGText>
            </Text>
          </TouchableOpacity>
          {this.state.dropped && (
            <View style={[styles.droppedWrapper]}>
              {Object.keys(languages).map(key => {
                const color = Config.lang === key ? blueMedMain : greyMed4
                return (
                  <TouchableOpacity
                    key={key}
                    onPress={() => this.toggleLanguage(key)}>
                    <Text style={[styles.langText, {color}]}>
                      {languages[key]}
                    </Text>
                  </TouchableOpacity>
                )
              })}
            </View>
          )}
        </View>
      </OutsideClickWrapper>
    )
  }
}

const styles = StyleSheet.create({
  langWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    margin: scaledSize(20, {maxDiff: 5}),
    justifyContent: 'center',
    alignItems: 'center'
  },
  selectedLangWrapper: {
    textAlign: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: scaledSize(100, {minSize: 75}),
    padding: scaledSize(8, {maxDiff: 2}),
    borderColor: Styles.colors.greyMed4,
    borderWidth: 1,
    borderRadius: 3
  },
  selectedLang: {
    fontSize: scaledSize(15, {maxDiff: 2}),
    color: Styles.colors.greyMed4,
    width: '100%'
  },
  droppedWrapper: {
    marginVertical: 10,
    minWidth: 80,
    paddingVertical: 4,
    minHeight: 0,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    // paddingVertical: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5
  },
  langText: {
    fontSize: 11,
    paddingHorizontal: 10,
    textAlign: 'center',
    paddingVertical: 8,
    fontWeight: '600',
    width: '100%'
  }
})
