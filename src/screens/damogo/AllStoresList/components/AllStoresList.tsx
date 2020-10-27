import React, {useRef, useState} from 'react'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/components/DGText'
import FilterModal from 'src/components/FilterModal'

import StoreItemGL from 'src/components/StoreItemGL'
import HomeNavHeader from 'src/components/HomeNavHeader'
import FilterIcon from 'assets/svgs/filter-icon.svg'
import SearchIcon from 'assets/svgs/search.svg'
import Covid19SafetyLink from 'src/damogo-ui/Covid19SafetyLink'
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native'
import {AllStoresListNavigation} from '../AllStoresListScreen'
import {trackEvent} from 'appcenter-analytics'
import {StoreMainFieldsFragment} from 'src/apollo/generated'
import {toStr} from 'src/utils'

type Props = {
  showEmpty: boolean
  refreshToggle: boolean | null
  loading: boolean
  stores: StoreMainFieldsFragment[]
  navigation: AllStoresListNavigation
  onTextChange: (inStr: string) => void
  setRefreshToggle: (state: boolean) => void
  onRefresh: (clearCache?: boolean) => void
  onLoadMore: () => void
  error: any
}
const AllStoresList = (props: Props) => {
  const {
    showEmpty,
    refreshToggle,
    loading,
    navigation,
    stores,
    onTextChange,
    onRefresh,
    onLoadMore,
    error
  } = props
  const [filterVisible, setFilterVisible] = useState(false)
  const flatListRef = useRef<FlatList<StoreMainFieldsFragment> | null>(null)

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

  const closeFilter = (clearCache?: boolean) => {
    Config.log(3, 'AllStoresList: closeFilter.')
    Config.log(
      5,
      'AllStoresList: closeFilter: filters:',
      JSON.parse(Config.storeFilters)
    )
    trackEvent('Filter closed', {Filters: Config.storeFilters})
    setFilterVisible(false)
    if (clearCache) {
      onRefresh(clearCache)
    }
  }

  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <HomeNavHeader
        leftBack={true}
        leftBackPressed={() => {
          props.navigation.navigate('HomeScreen')
        }}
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
      {loading && stores.length === 0 && (
        <ActivityIndicator size="large" style={{marginTop: 10}} />
      )}
      {error && !loading && (
        <DGText style={{marginTop: 15}}>Error has occured</DGText>
      )}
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
              data={stores}
              renderItem={({item}) => <StoreItemGL {...{item, navigation}} />}
              keyExtractor={(store: StoreMainFieldsFragment) => toStr(store.id)}
              // keyExtractor={(store: StoreMainFieldsFragment, index) => {
              //   //duplicate keys do not happen, but if ever does, prevent app crash
              //   return `${toStr(store.id)}-${index}`
              // }}
              extraData={refreshToggle} // Have the FlatList watch this for refresh.
              onRefresh={onRefresh} // For pull-down refreshing.
              refreshing={false}
              onEndReached={onLoadMore}
              onEndReachedThreshold={0.5}
            />
            {stores.length > 5 && (
              <TouchableOpacity
                style={styles.floatButton}
                onPress={scrollToTop}>
                <DGText style={styles.floatButtonIcon}>{'\uf062'}</DGText>
              </TouchableOpacity>
            )}
          </>
        )}
      </View>
    </View>
  )
}
export default AllStoresList

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: '#f0ffff'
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
    backgroundColor: Styles.colors.bgCreamyWhite,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    bottom: 15,
    right: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1
    },
    shadowOpacity: 0.19,
    shadowRadius: 8.3,
    elevation: 8,
    zIndex: 999999
  },
  floatButtonIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 20,
    color: Styles.colors.blueMed2
  }
})
