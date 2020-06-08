import React, {useRef, useState} from 'react'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/components/DGText'
import FilterModal from 'src/components/FilterModal'
import DGToastMessage from 'src/components/DGToastMessage'

import StoreItemGL from 'src/components/StoreItemGL'
import HomeNavHeader from 'src/components/HomeNavHeader'
import FilterIcon from 'assets/svgs/equalizer-line.svg'
import SearchIcon from 'assets/svgs/search.svg'
import Covid19SafetyLink from 'src/damogo-ui/Covid19SafetyLink'
import {View, FlatList, StyleSheet} from 'react-native'
import {TouchableOpacity} from 'react-native-gesture-handler'
import {AllStoresListNavigation} from '../AllStoresListScreen'
import {trackEvent} from 'appcenter-analytics'
import {Store} from 'src/apollo/generated'
import {toStr} from 'src/utils'
import {filterStores} from 'src/helpers/filterStores'

type Props = {
  toastMessage: string
  toastVisible: boolean
  showEmpty: boolean
  refreshToggle: boolean | null
  loading: boolean
  stores: Store[] | []
  navigation: AllStoresListNavigation
  onTextChange: (inStr: string) => void
  onRefresh: () => void
}
const AllStoresList = (props: Props) => {
  const {
    toastMessage,
    toastVisible,
    showEmpty,
    refreshToggle,
    loading,
    navigation,
    stores,
    onTextChange,
    onRefresh
  } = props
  const [filterVisible, setFilterVisible] = useState(false)
  const flatListRef = useRef<FlatList<Store> | null>(null)

  const scrollToTop = () => {
    Config.log(3, 'AllStoresList: scrollToTop.')
    flatListRef.current!.scrollToOffset({
      animated: true,
      offset: 0
    })
  }
  const filterPressed = () => {
    Config.log(3, 'AllStoresList: filterPressed.')
    trackEvent('Filter clicked')
    setFilterVisible(true)
  }

  const closeFilter = () => {
    Config.log(3, 'AllStoresList: closeFilter.')
    Config.log(
      5,
      'AllStoresList: closeFilter: filters:',
      JSON.parse(Config.filters)
    )
    trackEvent('Filter closed', {Filters: Config.filters})
    setFilterVisible(false)

    onRefresh()
  }
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <HomeNavHeader
        leftIcon={<SearchIcon />}
        rightIcon={<FilterIcon onPress={filterPressed} />}
        onChangeText={onTextChange}
        onEndEditing={onRefresh}
        inputValue={Config.filterSearch}
      />
      <Covid19SafetyLink
        currentLocale={Config.lang}
        label={Config.i18n('donateGoods')}
        textStyle={{lineHeight: 20, fontSize: 12}}
      />

      {toastVisible ? <DGToastMessage message={toastMessage} /> : null}
      <View style={[Styles.common.mainBody, styles.mainBody]}>
        {filterVisible ? <FilterModal onClose={closeFilter} /> : null}
        {showEmpty ? (
          <TouchableOpacity style={{marginTop: 20}} onPress={filterPressed}>
            <View>
              <DGText style={styles.reminderText}>
                {Config.i18n('emptyOffersList')}
              </DGText>
            </View>
          </TouchableOpacity>
        ) : (
          <>
            <FlatList
              ref={ref => {
                flatListRef.current = ref
              }}
              style={styles.flatList}
              data={filterStores(stores)}
              renderItem={({item}) => <StoreItemGL {...{item, navigation}} />}
              keyExtractor={(store: Store) => toStr(store.id)}
              extraData={refreshToggle} // Have the FlatList watch this for refresh.
              onRefresh={onRefresh} // For pull-down refreshing.
              refreshing={loading}
            />
            <TouchableOpacity style={styles.floatButton} onPress={scrollToTop}>
              <DGText style={styles.floatButtonIcon}>{'\uf062'}</DGText>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  )
}
export default AllStoresList

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: 'rgb(240, 255, 255)'
  },
  mainBody: {
    padding: 3,
    paddingBottom: 0
  },
  flatList: {
    width: '100%'
  },
  reminderText: {
    width: 250,
    textAlign: 'center'
  },
  floatButton: {
    position: 'absolute',
    backgroundColor: Styles.colors.backgroundWhite,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    bottom: 15,
    right: 15,
    justifyContent: 'center',
    alignItems: 'center'
  },
  floatButtonIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 20,
    color: Styles.colors.medBlue2
  }
})
