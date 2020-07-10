import React, {useEffect, useState} from 'react'
import {StyleSheet, View, Alert, BackHandler} from 'react-native'

import Analytics from 'appcenter-analytics'

import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/components/DGText'
import Favourites from 'src/components/Favourites'
import StoreItem from 'src/components/StoreItem'
import BurgerIcon from 'assets/svgs/burger-menu.svg'
import PencilIcon from 'assets/svgs/pencil-fill.svg'
import CheckIcon from 'assets/svgs/check-fill.svg'
import DGTabs, {Tab} from 'src/components/DGTabs'
import ApiConn from 'src/services/ApiConn'

import HomeNavHeader from 'src/components/HomeNavHeader'
import DraggableFlatList from 'src/components/DraggableList'
import {useEffectDeep} from 'src/hooks/useEffectDeep'
import {FlatList} from 'react-native-gesture-handler'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import {Store} from 'src/damogo-models'

type listItemProps = {
  item: Store
  drag?: () => void
  isActive?: boolean
}

const tabs: Tab[] = [
  {label: Config.i18n('customSettingTabLabel'), value: 'first'},
  {label: Config.i18n('nearestStoreTabLabel'), value: 'label'}
]
// Display component for choosing a number.
const AllFavorites = (props: {
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<DamogoTabNavParamList, 'AllFavorites'>,
    StackNavigationProp<MainStackParamList>
  >
}) => {
  const [refreshing, setRefreshing] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [screenFocused, setScreenFocused] = useState(true)
  const [refreshToggle, setRefreshToggle] = useState(false)
  const [activeTab, setActiveTab] = useState(() => tabs[0].value)
  const [allFavorites, setAllFavorites] = useState<Store[]>([])
  const [favsByDistance, setFavsByDistance] = useState<Store[]>([])
  const [favsByCustomSort, setFavsByCustomSort] = useState<Store[]>([])

  const {navigation} = props

  const handleBackPress = () => {
    navigation.navigate('HomeScreen')
    return true // Need this for the BackHandler to not propagate.
  }
  const sortFavsByDistance = () => {
    const sortedByDistance = allFavorites.sort(
      (a, b) => a.distance - b.distance
    )
    setFavsByDistance(sortedByDistance)
  }

  const sortFavsByCustomSort = () => {
    const favIds = Config.getFavoriteSortIds()
    const sortDefined: Store[] = []
    const sortUndefined: Store[] = []
    allFavorites.forEach(fav => {
      favIds.includes(fav.store_id)
        ? sortDefined.push(fav)
        : sortUndefined.push(fav)
    })
    const sortDefinedSorted: Store[] = sortDefined.sort(
      (a, b) => favIds.indexOf(a.store_id) - favIds.indexOf(b.store_id)
    )
    const newCustomSorting = [...sortDefinedSorted, ...sortUndefined]
    setFavsByCustomSort(newCustomSorting)
  }

  useEffect(() => {
    Config.log(3, 'AllFavorites: componentDidMount.')

    const removeFocusListener = navigation.addListener('focus', () => {
      setScreenFocused(true)
      favoritesFocused()
      BackHandler.addEventListener('hardwareBackPress', handleBackPress)
    })
    const removeBlurListener = navigation.addListener('blur', () => {
      setScreenFocused(false)
      BackHandler.removeEventListener('hardwareBackPress', handleBackPress)
    })

    if (Config.sessionToken !== '') {
      // Get templates from API server from beginning.
      refreshList()
    }
    return () => {
      Config.log(3, 'AllFavorites: componentWillUnmount.')
      removeFocusListener && removeFocusListener()
      removeBlurListener && removeBlurListener()
    }
  }, [])
  useEffect(() => {
    if (screenFocused) {
      setEditMode(false)
      sortFavsByCustomSort()
    }
  }, [screenFocused])

  useEffectDeep(() => {
    sortFavsByDistance()
    sortFavsByCustomSort()
  }, [allFavorites])

  const favoritesFocused = () => {
    if (Config.sessionToken === '') {
      Alert.alert(
        Config.i18n('notLoggedInFavoritesTitle'),
        Config.i18n('notLoggedInFavoritesText'),
        [
          {
            text: Config.i18n('alertCancel'),
            onPress: async () => {
              Config.log(
                5,
                'AllFavorites: componentDidMount: Not logged in, pressed Cancel!'
              )

              navigation.goBack()
            }
          },
          {
            text: Config.i18n('alertLogin'),
            onPress: async () => {
              Config.log(
                5,
                'AllFavorites: componentDidMount: Not logged in, pressed Login!'
              )

              props.navigation.navigate('Login')
            }
          }
        ]
      )
    } else {
      refreshList()
    }
  }

  const refreshList = () => {
    Config.log(3, 'AllFavorites: refreshList.')
    setRefreshing(true)
    // ApiConn.getStores()
    ApiConn.getAllFavorites()
      .then(results => {
        Config.log(5, 'AllFavorites: refreshList: results:', results)
        setRefreshing(false)
        setAllFavorites(results)
        setRefreshToggle(prev => !prev)
      })
      .catch(error => {
        Analytics.trackEvent('ERROR: getAllFavorites', {
          Error: JSON.stringify(error)
        })
        Config.log(1, 'AllFavorites: refreshList: CATCH: error:', error)
        setRefreshing(false)
      })
  }

  const renderRightTopIcon = () => {
    if (!editMode || activeTab === tabs[1].value) {
      return null
    }

    return <BurgerIcon height={35} width={35} />
  }
  const renderItem = ({item, drag, isActive}: listItemProps) => {
    return (
      <View
        style={isActive && {transform: [{scaleX: 0.9}, {scaleY: 0.9}]}}
        key={item.store_id}>
        <StoreItem
          onLongPress={() => {
            if (typeof drag === 'function') {
              setEditMode(true)
              drag()
            }
          }}
          {...{item, ...props}}
          rightIcon={renderRightTopIcon()}
          leftIcon={<Favourites style={styles.favoritesWrapper} store={item} />}
          favorites={true}
        />
      </View>
    )
  }

  // const closeFilter = () => {
  //   Config.log(3, 'AllStoresList: closeFilter.')
  //   Config.log(
  //     5,
  //     'AllStoresList: closeFilter: filters:',
  //     JSON.parse(Config.filters)
  //   )
  //   Analytics.trackEvent('Filter closed', {Filters: Config.filters})

  //   // allFilters.current = inFilters;
  //   setFilterVisible(false)

  //   refreshList()
  // }
  const onTabChange = (tab: Tab) => {
    if (editMode) {
      setEditMode(false)
      sortFavsByCustomSort()
    }
    setActiveTab(tab.value)
  }
  Config.log(3, 'AllFavorites: render.')

  const flatlistProps = {
    keyExtractor: (store: Store) => store.store_id.toString(),
    extraData: refreshToggle, // Have the FlatList watch this for refresh.
    onRefresh: refreshList, // For pull-down refreshing.
    refreshing
  }
  let mainBody: JSX.Element | null = null
  if (refreshing || allFavorites.length > 0) {
    mainBody = (
      <>
        <DGTabs
          tabs={tabs}
          onTabChange={onTabChange}
          activeTab={activeTab}
          withTopBorder={true}
        />
        {activeTab === tabs[0].value ? (
          <>
            {screenFocused ? (
              /*
              We are re-arranging lists according to saved sort ids if dragged lists are left without Saving.
              But draggableList is keeping positions of those unsaved dragged items instead of new arranged items.
              Thus unmounting DraggableList in focus blur clears old positions.
              */
              <DraggableFlatList
                wrapperStyle={styles.flatList}
                data={favsByCustomSort}
                renderItem={({item, drag, isActive}) =>
                  renderItem({item, drag, isActive})
                }
                onDragEnd={({data}) => setFavsByCustomSort(data)}
                {...flatlistProps}
              />
            ) : null}
          </>
        ) : (
          <FlatList
            style={styles.flatList}
            data={favsByDistance}
            renderItem={renderItem}
            {...flatlistProps}
          />
        )}
      </>
    )
  } else {
    mainBody = (
      <DGText style={styles.noitemsText}>
        {Config.i18n('allFavoritesNoItemsText')}
      </DGText>
    )
  }
  const renderNavRightIcon = () => {
    if (activeTab === tabs[1].value) {
      return <View style={{width: 24}} />
    }
    if (editMode) {
      return (
        <CheckIcon
          onPress={() => {
            Config.setFavoriteSortIds(favsByCustomSort.map(fav => fav.store_id))
            setEditMode(false)
          }}
        />
      )
    }
    return <PencilIcon onPress={() => setEditMode(true)} />
  }

  return (
    <View style={Styles.common.mainContainer}>
      <HomeNavHeader
        leftIcon={
          <DGText
            style={{
              fontFamily: Styles.fonts.awesomeSolid,
              fontSize: 25,
              color: Styles.colors.headerText,
              marginHorizontal: 5
            }}
            onPress={() => {
              props.navigation.navigate('HomeScreen')
            }}>
            {'\uf015'}
          </DGText>
        }
        leftIconStyle={{left: 0}}
        leftBackPressed={() => {
          props.navigation.navigate('HomeScreen')
        }}
        containerStyle={{paddingVertical: 10}}
        rightIcon={renderNavRightIcon()}
        // isWhiteBg={true}
        title={Config.i18n('allFavoritesHeader')}
      />
      <View style={[Styles.common.mainBody, styles.mainBody]}>{mainBody}</View>
    </View>
  )
}
export default AllFavorites
const styles = StyleSheet.create({
  mainBody: {
    paddingBottom: 0,
    backgroundColor: '#FFF'
  },
  flatList: {
    width: '100%'
  },
  itemWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    margin: 5,
    padding: 5,
    backgroundColor: Styles.colors.backgroundWhite
  },
  itemPic: {},
  itemRightWrapper: {
    flex: 1,
    marginLeft: 10
  },
  itemRightUpperWrapper: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
  },
  itemNameText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 16
  },
  itemRightLowerWrapper: {
    flexDirection: 'row'
  },
  itemRightDetailsWrapper: {
    flex: 1
  },
  itemPricesWrapper: {
    flexDirection: 'row'
  },
  itemPickupText: {
    fontSize: 12
  },
  ratingWrapper: {
    flexDirection: 'row'
  },
  ratingIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: Styles.colors.lightBlue2,
    fontSize: 11,
    marginRight: 5
  },
  ratingText: {
    color: Styles.colors.lightBlue2,
    fontSize: 12
  },
  favoritesWrapper: {
    flex: 1,
    position: 'absolute',
    left: 10,
    top: 10
  },
  noitemsText: {
    width: 250,
    textAlign: 'center',
    padding: 10,
    margin: 20,
    borderWidth: 1,
    borderColor: Styles.colors.disabledGrey,
    borderRadius: 10
  }
})
