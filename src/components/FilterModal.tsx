import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Modal,
  Switch,
  // Picker,
  // TimePickerAndroid,
  Platform,
  Dimensions,
  ScrollView,
  SafeAreaView
} from 'react-native'

import Analytics from 'appcenter-analytics'
import Styles from '../config/Styles'
import Config, {StoreFilters} from '../config/Config'
import DGText from './DGText'
import DGButton from './DGButton'
import FilterIcon from '../../assets/svgs/filter-icon.svg'

import ApiConn from 'src/services/ApiConn'
import {StoreCategory} from 'src/apollo/generated'
import {FilterParams} from 'src/screens/damogo/AllStoresList/AllStoresListScreen'

type Props = {
  onClose: (params?: FilterParams) => void
}

type State = {
  refreshToggle: false
  pickup_start_time: '18:00'
  pickup_end_time: '22:00'
  storesEnabled: ReadonlyArray<StoreCategory>
  showAvailableOnly: boolean
  toggleRefresh?: boolean
}

export default class FilterModal extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      refreshToggle: false,
      pickup_start_time: '18:00', // Starting values.
      pickup_end_time: '22:00', // Starting values.
      ...Config.defaultFilters
    }
  }

  // All the kinda of stores.
  storeOptions: ({code: StoreCategory; icon: string})[] = [
    {code: StoreCategory.Restaurant, icon: '\uf2e7'},
    {code: StoreCategory.Grocery, icon: '\uf094'},
    {code: StoreCategory.CoffeeShop, icon: '\uf0f4'},
    {code: StoreCategory.Bakery, icon: '\uf54e'},
    {code: StoreCategory.FarmProduce, icon: '\uf722'}
  ]

  // allUnits = [(<Picker.Item label="Getting neighborhoods..." value={0} key={0} />)];  // For the neighborhood picker.
  allUnits: ({label?: string; value: number})[] = [
    {label: 'Getting neighborhoods...', value: 0}
  ] // For the neighborhood picker.

  hasFilterChanged() {
    const {storesEnabled, showAvailableOnly} = this.state
    const filtersInStorage = JSON.parse(Config.storeFilters) as StoreFilters

    // just to be safe
    if (!filtersInStorage) {
      return true
    }
    if (showAvailableOnly !== filtersInStorage.showAvailableOnly) {
      return true
    }
    if (storesEnabled.length !== filtersInStorage.storesEnabled.length) {
      return true
    }
    let changed = false
    storesEnabled.forEach((el, inx) => {
      if (el !== filtersInStorage.storesEnabled[inx]) {
        changed = true
      }
    })
    return changed
  }
  componentDidMount() {
    Config.log(3, 'FilterModal: componentDidMount.')
    // Fill the neighborhood picker, while the modal is loading/loaded.
    ApiConn.getNeighborhoods() // Get list from API.
      .then(unitOptions => {
        if (
          unitOptions !== null &&
          Array.isArray(unitOptions) &&
          unitOptions.length > 0
        ) {
          Config.log(
            5,
            'FilterModal: componentDidMount: getNeighborhoods: SUCCESS: unitOptions:',
            unitOptions
          )

          this.allUnits = [] // Empty out the current contents (eg. default values)
          for (let i = 0; i < unitOptions.length; i++) {
            // Fill the picker options array.
            const newOption =
              unitOptions[i][Config.lang === 'ko' ? 'name_ko' : 'name_en']
            const value = unitOptions[i].id
            Config.log(5, 'VALUE: ', value)
            // Config.log(5, "unitOptions[i]", unitOptions[i], "Config.lang", Config.lang, "newOption:", newOption);
            // this.allUnits.push(<Picker.Item label={newOption} value={value} key={newOption} />);
            this.allUnits.push({label: newOption, value: value})
          }
          this.setState({toggleRefresh: !this.state.toggleRefresh}) // Force refresh.
        }
      })
      .catch(err => {
        Analytics.trackEvent('ERROR', {getNeighborhoods: JSON.stringify(err)})
        Config.log(
          1,
          'FilterModal: componentDidMount: getNeighborhoods: CATCH: err:',
          err
        )
      })

    let filtersParsed = JSON.parse(Config.storeFilters)
    Config.log(
      5,
      'FilterModal: componentDidMount: storeFilters:',
      filtersParsed
    )
    if (
      Config.storeFilters &&
      filtersParsed !== null &&
      filtersParsed !== undefined
    ) {
      Config.log(
        1,
        'FilterModal: ComponentDidMount: if exists(storeFilters) = TRUE: Config.storeFilters: ',
        filtersParsed
      )

      this.setState(
        {
          ...this.state,
          ...filtersParsed
        },
        () => {
          Config.log(
            1,
            'FilterModal: ComponentDidMount: newState: ',
            filtersParsed
          )
          Config.log(
            1,
            'FilterModal: ComponentDidMount: this.state: ',
            this.state
          )
        }
      )
    }
  }

  modalSelectPressed(inName: StoreCategory) {
    Config.log(3, 'FilterModal: modalSelectPressed: inName:', inName)

    const currPos = this.state.storesEnabled.indexOf(inName)
    if (currPos === -1) {
      this.setState({storesEnabled: [...this.state.storesEnabled, inName]}) // Using spread operator while creating new array.
    } else {
      let tempArray = [...this.state.storesEnabled] // Creating copy of state before changing it.
      tempArray.splice(currPos, 1)
      this.setState({storesEnabled: tempArray}) // Put the new array in to state.
    }
    this.setState({toggleRefresh: !this.state.toggleRefresh})
  }

  resetToDefault() {
    this.setState(Config.defaultFilters)
  }

  modalClosing() {
    Config.log(5, 'filters', Config.storeFilters)
    if (!this.hasFilterChanged()) {
      // if cache is cleared even if filter does not change, it is causing some bugs
      return this.justCloseModal()
    }
    const newFiltersToAsync = {
      showAvailableOnly: this.state.showAvailableOnly
    }

    const newFiltersToConfig = {
      storesEnabled: this.state.storesEnabled
    }
    let mergeObj = JSON.stringify({
      ...newFiltersToAsync,
      ...newFiltersToConfig
    })

    Config.log(5, 'mergeObj', mergeObj)
    Config.log(5, 'storeFilters', Config.storeFilters)
    Config.setToStorage('storeFilters', JSON.stringify(newFiltersToAsync))
      .then(() => {
        Config.storeFilters = mergeObj
        Config.log(
          1,
          'FilterModal: modalClosing: SettedToStorage: ',
          JSON.stringify(newFiltersToAsync)
        )
        Config.log(
          1,
          'FilterModal: modalClosing: SettedToConfig: ',
          JSON.stringify({...newFiltersToAsync, ...newFiltersToConfig})
        )
        Config.log(
          1,
          'FilterModal: modalClosing: FINAL VERSION: Config.storeFilters: ',
          Config.storeFilters
        )
      })
      .catch(error => {
        Analytics.trackEvent('ERROR', {
          'modalClosing setToStorage': JSON.stringify(error)
        })
        // this.setState({ refreshing: false, });
        Config.log(5, 'FilterModal: modalClosing: setToStorage: error:', error)
      })
    this.props.onClose({
      onlyWithOffers: this.state.showAvailableOnly,
      //@ts-ignores
      storeCategories: this.state.storesEnabled
    })
  }

  justCloseModal() {
    Config.log(5, 'just close')
    this.props.onClose()
  }

  render() {
    // Config.log(3, "FilterModal: renderFilterModal.");
    // Config.log(5, "FilterModal: renderFilterModal: this.allUnits:", this.allUnits);
    const fullWidth = Dimensions.get('window').width //full width

    let allStores = []
    for (let i = 0; i < this.storeOptions.length; i++) {
      // Styles for selected items.
      let selectItemEnabledBack = null
      let selectItemEnabledTextIcon = null
      let selectItemEnabledTextCaption = null

      if (this.state.storesEnabled.indexOf(this.storeOptions[i].code) !== -1) {
        selectItemEnabledBack = styles.modalSelectEnabledBack
        selectItemEnabledTextIcon = styles.modalSelectEnabledTextIcon
        selectItemEnabledTextCaption = styles.modalSelectEnabledCaption
      }

      allStores.push(
        <TouchableOpacity
          style={styles.modalSelectItemWrapper}
          onPress={() => this.modalSelectPressed(this.storeOptions[i].code)}
          key={i}>
          <View style={[styles.modalSelectIconWrapper, selectItemEnabledBack]}>
            <DGText style={[styles.modalSelectIcon, selectItemEnabledTextIcon]}>
              {this.storeOptions[i].icon}
            </DGText>
          </View>
          <DGText
            style={[
              styles.modalText,
              styles.modalSelectText,
              selectItemEnabledTextCaption
            ]}>
            {Config.i18nFilterOption(this.storeOptions[i].code)}
          </DGText>
        </TouchableOpacity>
      )
    }

    let scaleUpSwitch = null
    if (Platform.OS === 'android') {
      scaleUpSwitch = {transform: [{scaleX: 1.25}, {scaleY: 1.25}]}
    }

    return (
      <Modal
        animationType="slide"
        transparent={false}
        visible={true}
        onRequestClose={() => this.justCloseModal()}>
        <SafeAreaView style={{flex: 1}}>
          <ScrollView contentContainerStyle={{flexGrow: 1, width: fullWidth}}>
            <View style={styles.modalFilter}>
              <View style={styles.modalHeader}>
                <TouchableOpacity
                  style={styles.modalHeaderCloseWrapper}
                  onPress={() => this.justCloseModal()}>
                  <DGText style={styles.modalHeaderIcon}>{'\uf060'}</DGText>
                </TouchableOpacity>
                <FilterIcon style={styles.modalFilterIconImage} />
                <DGText style={styles.modalHeaderText}>
                  {Config.i18n('filterModalTitle')}
                </DGText>
              </View>
              <View style={styles.modalBody}>
                <View style={styles.modalSectionWrapper}>
                  <DGText style={styles.modalText}>
                    {Config.i18n('filterModalShowOnly')}
                  </DGText>
                  <View style={styles.modalSelectWrapper}>{allStores}</View>
                </View>
                <View style={styles.modalSectionWrapper}>
                  <View style={styles.modalToggleRow}>
                    <Switch
                      onValueChange={val => {
                        this.setState({showAvailableOnly: val})
                      }}
                      // thumbColor={Styles.colors.blueDark1}
                      style={scaleUpSwitch}
                      value={this.state.showAvailableOnly}
                    />
                    <DGText style={[styles.modalText, styles.modalToggleText]}>
                      {Config.i18n('filterModalShowOnlyAvailable')}
                    </DGText>
                  </View>
                </View>
                {/* <View
                  style={[
                    styles.modalSectionWrapper,
                    styles.modalLastSectionWrapper
                  ]}>
                  <TouchableOpacity
                    style={styles.modalLocationRow}
                    onPress={() => {
                      this.setState({
                        filterLocationByMe: true,
                        showOnlyHood: ''
                      })
                    }}>
                    <View
                      style={[
                        styles.modalLocationButton,
                        !this.state.filterLocationByMe
                          ? styles.modalButtonDisabled
                          : null
                      ]}
                    />
                    <DGText
                      style={[
                        styles.modalText,
                        styles.modalToggleText,
                        !this.state.filterLocationByMe
                          ? styles.modalTextDisabled
                          : null
                      ]}>
                      {Config.i18n('filterModalShowClosestToMe')}
                    </DGText>
                  </TouchableOpacity>
                </View> */}
              </View>
              <View style={styles.modalActionWrapper}>
                <DGButton
                  style={styles.modalActionButton}
                  text={Config.i18n('buttonReset')}
                  onPress={() => this.resetToDefault()}
                />
                <DGButton
                  style={styles.modalActionButton}
                  text={Config.i18n('buttonConfirm')}
                  onPress={() => this.modalClosing()}
                />
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    )
  }
}

const styles = StyleSheet.create({
  modalFilter: {
    flex: 1,
    margin: 20,
    padding: 15,
    borderRadius: 10,
    backgroundColor: Styles.colors.blueDark2
  },
  modalText: {
    color: Styles.colors.textWhiteCreamy
  },
  modalTextDisabled: {
    color: Styles.colors.disabledGrey
  },
  modalButtonDisabled: {
    backgroundColor: Styles.colors.disabledGrey
  },
  modalHeader: {
    flexDirection: 'row',
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: Styles.colors.greyDark1
  },
  modalHeaderCloseWrapper: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 40
    // backgroundColor: 'red',
  },
  modalHeaderIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 20,
    color: Styles.colors.textWhiteCreamy
  },
  modalFilterIconImage: {
    width: 15,
    height: 15
  },
  modalHeaderText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 15,
    color: Styles.colors.textWhiteCreamy,
    marginLeft: 10
  },
  modalBody: {
    paddingHorizontal: 30
  },
  modalSectionWrapper: {
    paddingVertical: 15,
    // marginVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: Styles.colors.greyDark1
  },
  modalLastSectionWrapper: {
    borderBottomWidth: 0
  },
  modalPickupHoursWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalPickupText: {
    fontSize: 30
  },
  modalSelectWrapper: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  modalSelectItemWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalSelectIconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 30,
    height: 30,
    backgroundColor: Styles.colors.textWhiteCreamy,
    borderRadius: 15,
    marginTop: 20,
    marginBottom: 10
  },
  modalSelectIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 14,
    color: Styles.colors.blueDark2
  },
  modalSelectEnabledBack: {
    borderWidth: 0,
    backgroundColor: Styles.colors.textBlue
  },
  modalSelectEnabledTextIcon: {
    color: Styles.colors.textWhiteCreamy
  },
  modalSelectEnabledCaption: {
    color: Styles.colors.textBlue
  },
  modalSelectText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 7
  },
  modalToggleRow: {
    marginVertical: 5,
    flexDirection: 'row',
    alignItems: 'center'
  },
  modalToggleText: {
    flex: 1,
    marginLeft: 10
  },
  modalLocationRow: {
    marginVertical: 7,
    flexDirection: 'row',
    alignItems: 'center'
  },
  modalLocationButton: {
    width: 25,
    height: 25,
    borderRadius: 15,
    backgroundColor: Styles.colors.textBlue
  },
  modalActionWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  modalActionButton: {
    width: 125
  }
})
