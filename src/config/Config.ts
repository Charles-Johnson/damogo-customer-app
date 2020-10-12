import {Alert, Platform, PermissionsAndroid} from 'react-native'
import AsyncStorage from '@react-native-community/async-storage'
import Analytics from 'appcenter-analytics'
import Geolocation from 'react-native-geolocation-service'

import Lang, {SimpleKey, SupportedLanguage, ArrayKey} from './Lang'
import {checkLangOrDefault, getCountryCC} from './langUtils'
import {Store, Profile} from '../damogo-models'

import BuildConfig from '../../build.json'
import {isObj} from '../utils/objectUtils'
import ApiConn from '../services/ApiConn'
import {envConfig, featureList} from './envConfig'
import firebase from 'react-native-firebase'
import {
  StoreMainFieldsFragment,
  StoreAllFieldsFragment,
  StoreCategory
} from 'src/apollo/generated'
import StoreMethods from 'src/helpers/StoreMethods'
export interface Notification {
  type?: 'CANCELLED' | 'NEWOFFER' | 'PICKEDUP'
  receipt_code?: string
}
export type StoreCartType = {
  [productId: number]: number
}

// CartsDictType = dictionary/object of all store carts
export type CartsDictType = {
  [storeId: number]: StoreCartType
}
export type StorageFilters = {
  storesEnabled: StoreCategory[]
  showFavoritesOnly: boolean
  showAvailableOnly: boolean
  filterLocationByMe: boolean
  showOnlyHood: string
}

// for example if cart = {34: {22: 4}}, then 34 is store id, 22 is product id and the count of that product
// cart can be empty object if no stores are saved yet
// similarly each store object can be empty as well if no product id is added yet or all product ids are removed in cart screen (when user removes added item manually)

export type AppVersionStatus = 'NEED_UPDATING' | 'OPTIONAL' | 'UP_TO_DATE'
type StoreGL = StoreMainFieldsFragment | StoreAllFieldsFragment
type AllAsyncKeys =
  | 'sessionToken'
  | 'lang'
  | 'gps'
  | 'mute'
  | 'storeFilters'
  | 'news'
  | 'favoriteIds'
  | 'cartObject'

class Config {
  versionNum = 'a.0.1.0' // EDIT THIS VALUE IN build.json!
  // Used by the ApiConn to point to the API server.
  // apiUrl = "http://damogoapi.wcoding.com:8880/";
  // apiUrl = "https://damogoapi.wcoding.com:8844/";
  apiUrl = envConfig.apiUrl
  // apiUrl = "http://10.0.0.115/"  // EDIT THIS VALUE IN build.json!

  customerServiceEmail = 'cs@damogo.co.kr'

  paymentSecretUuid = 'f3606d20-3355-11e9-b210-d663bd873d93'

  LOG_LEVEL = 5 // EDIT THIS VALUE IN build.json!
  SHOW_ERROR_ALERTS = true // EDIT THIS VALUE IN build.json!
  // SHOW_ERROR_ALERTS = false;

  PAYMENT_MODE = 'TEST' // EDIT THIS VALUE IN build.json!

  // Used by react-native-image-picker. These will typically be the same value, since the we don't know if photos are taken landscpe or portrait.
  UPLOAD_IMAGE_MAX_HEIGHT = 1200
  UPLOAD_IMAGE_MAX_WIDTH = 1200
  UPLOAD_IMAGE_QUALITY = 0.8 // From 0 to 1.

  // Used to validate inputs. Make sure the input values only contains numbers, letters, and choice extras.
  allowedChars = /^[0-9a-zA-Z -\(\)\*\&\/\,\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF]+$/g
  allowedNums = /^[0-9]+$/g
  pageSize = 10
  minimumOrder = 20000

  // Default images.
  images = {
    noFoodPic: require('../../assets/images/noFoodPic.png'),
    logoGreyBlue: require('../../assets/images/logogreyblue.png'),
    bowlIcon: require('../../assets/images/damogo_bowl_icon.png'),
    b2cPic: require('../../assets/images/B2C.png'),
    c2cPic: require('../../assets/images/C2C.png'),
    foodCategory: require('../../assets/images/food_category.png'),
    nonfoodCategory: require('../../assets/images/nonfood_category.png'),
    profilePlaceHolder: require('../../assets/images/profilePlaceholder.png')
  }

  // Used by AllStoresList and StoreMaps.
  storeFilters = ''

  // Set by Login. Used by Splash to verify session. The initialize function will also put these into the Config.
  // TODO: change notifications, gps to notification_enable in other files
  allAsyncKeys: AllAsyncKeys[] = [
    'sessionToken',
    'lang',
    'gps',
    'mute',
    'storeFilters',
    'news',
    'favoriteIds',
    'cartObject'
  ]

  profile?: Profile
  sessionToken?: string
  lang: SupportedLanguage = checkLangOrDefault()
  gps?: string
  mute?: string
  news?: string
  favoriteIds: string = ''
  cartObject: string = ''

  storesEnabled: StoreCategory[] = [
    StoreCategory.Restaurant,
    StoreCategory.CoffeeShop,
    StoreCategory.Bakery,
    StoreCategory.Grocery,
    StoreCategory.FarmProduce
  ]
  // default storeFilters for "reset" buttonandfor initializing config
  // First luanch
  defaultFilters: StorageFilters = {
    storesEnabled: this.storesEnabled,
    showFavoritesOnly: false,
    showAvailableOnly: false,
    filterLocationByMe: true,
    showOnlyHood: ''
  } as const

  // Set by Login and Splash, after reading from Profile API.
  // We're not writing these into Async so that we don't have to keep this data in sync with the API.
  // When the store user edits the profile, we don't have to write to API, then Config, and AsyncStorage.
  // Instead, we just write to the API, then navigate the app back to Splash, which reloads these into Config.

  // Other data that's not part of the user data
  newLat = 0
  newLon = 0
  newStoreId = 0
  lat = 0
  lon = 0
  address = ''
  granted: boolean = false
  deviceToken = ''
  filterSearch = ''
  notifyTime = ''
  neighborhoodById: {[id: number]: {name_en: string; name_ko?: string}} = {}
  initialCC: string = 'Indonesia'

  remoteConfig: {[feature: string]: boolean} = {}
  localConfig: {[feature: string]: boolean} = featureList

  getVersionStatus = async (): Promise<AppVersionStatus> => {
    try {
      const res = await ApiConn.customerAppVersions()
      const {minimumVersion, latestVersion} = res
      if (
        Number(minimumVersion.major) > Number(BuildConfig.version.major) ||
        (Number(minimumVersion.major) === Number(BuildConfig.version.major) &&
          Number(minimumVersion.minor) > Number(BuildConfig.version.minor))
      ) {
        return 'NEED_UPDATING'
      } else if (
        Number(latestVersion.major) > Number(BuildConfig.version.major) ||
        (Number(latestVersion.major) === Number(BuildConfig.version.major) &&
          Number(latestVersion.minor) > Number(BuildConfig.version.minor))
      ) {
        return 'OPTIONAL'
      } else {
        return 'UP_TO_DATE'
      }
    } catch (err) {
      console.log('getVersionStatus err', err)
      Analytics.trackEvent('Min supported fetch error', {
        Version: this.versionNum
      })
      return 'UP_TO_DATE'
    }
  }
  // =======================================================================
  // INIT AND LOGOUT
  // =======================================================================

  // Makes sure the Config is in sync with the Async Storage. This should be first thing called as app loads.
  initializeConfig = (): Promise<string | undefined> => {
    this.log(3, 'Config: initializeConfig.')
    if (__DEV__) {
      this.remoteConfig = this.localConfig
    } else {
      firebase
        .config()
        .fetch()
        .then(() => firebase.config().activateFetched())
        .then(() => firebase.config().getValue('featureList'))
        .then(data => {
          this.remoteConfig = JSON.parse(data.val())
        })
        .catch(error => {
          Analytics.trackEvent('ERROR', {
            'initializeConfig remoteConfig fetch': JSON.stringify(error)
          })
          this.remoteConfig = {
            damogoFriends: false,
            damogoForum: false,
            damogoNews: false
          }
        })
    }

    this.versionNum = `${BuildConfig.version.status}.${
      BuildConfig.version.major
    }.${BuildConfig.version.minor}.${BuildConfig.version.maintenance}`
    this.LOG_LEVEL = envConfig.debug
    this.apiUrl = envConfig.apiUrl
    this.apiUrl =
      Platform.OS === 'android'
        ? envConfig.apiUrl.replace('localhost', '10.0.2.2')
        : envConfig.apiUrl

    this.SHOW_ERROR_ALERTS = envConfig.errorAlerts
    this.PAYMENT_MODE = envConfig.paymentMode
    Analytics.trackEvent('App launched', {Version: this.versionNum})

    // Geolocation.requestAuthorization()
    // Use GPS to get the current location of the user.

    return new Promise(async (resolve, reject) => {
      // async function () {
      // NOTE: LOGLEVEL hasn't been properly intialized when first starting up, so compare against hardcoded inital value.

      try {
        this.androidCheckOrRequest().then(async () => {
          await this.geolocationRequest()
        })
        this.initialCC = getCountryCC()
        let allNeigborhoods = await ApiConn.getNeighborhoods()
        this.neighborhoodById = allNeigborhoods.reduce(
          (accumulator, item) =>
            Object.assign(accumulator, {
              [item.id]: {name_en: item.name_en, name_ko: item.name_ko}
            }),
          {}
        )
        if (this.LOG_LEVEL >= 5) {
          const allKeys = await AsyncStorage.getAllKeys()
          this.log(5, 'Config: initializeConfig: allKeys:', allKeys)
        }

        // Using await, since it makes sense to block while loading this stuff.
        const results = await AsyncStorage.multiGet(this.allAsyncKeys)

        this.log(5, 'Config: initializeConfig: results:', results)
        for (let i = 0; i < this.allAsyncKeys.length; i++) {
          this.log(
            5,
            'Config: initializeConfig: loading AsyncStorage key[' +
              this.allAsyncKeys[i] +
              '] value[' +
              results[i][1] +
              ']'
          )
          const key = this.allAsyncKeys[i]
          if (key === 'lang') {
            this.lang = checkLangOrDefault(results[i][1])
          } else {
            this[key] = results[i][1] || ''
          }
        }
        if (
          this.storeFilters === undefined ||
          this.storeFilters === null ||
          this.storeFilters === '' ||
          (Object.entries(this.storeFilters).length === 0 &&
            this.storeFilters.constructor === Object)
        ) {
          this.log(
            1,
            'Config: InitializeConfig: storeFilters NOT exists, storeFilters: ',
            this.storeFilters
          )
          this.setToStorage('storeFilters', JSON.stringify(this.defaultFilters))
            .then(() => {
              this.log(
                1,
                'Config: InitializeConfig: defaultfilters: storeFilters: ',
                this.storeFilters
              )
            })
            .catch(err => {
              this.log(1, 'Config: InitializeConfig: Catch: err: ', err)
              Analytics.trackEvent('ERROR', {
                'initializeConfig setToStorage filter': JSON.stringify(err)
              })
            })
        } else {
          let fullFilterList = {
            ...this.defaultFilters,
            ...JSON.parse(this.storeFilters)
          }
          this.storeFilters = JSON.stringify(fullFilterList)
          this.log(1, 'Config: Initializing: storeFilters: ', this.storeFilters)
        }

        Analytics.trackEvent('App launched, Logged In', {
          User: `${this.profile}`
        })
        resolve(this.sessionToken)
      } catch (e) {
        Analytics.trackEvent('ERROR', {initializeConfig: JSON.stringify(e)})
        this.log(1, 'Config: initializeConfig: CATCH: e:', e)
        reject()
      }
    })
  }

  async setAppData(inData: Profile) {
    this.log(3, 'Config: setAppData.')

    try {
      this.profile = inData

      return true
    } catch (error) {
      Analytics.trackEvent('ERROR', {setAppData: JSON.stringify(error)})
      this.log(1, 'Config: setAppData: inData:', inData, ' error:', error)
      return false
    }
  }
  /**
   * Revoked permission request on android devices, resolves only on GRANTED
   */
  androidCheckOrRequest() {
    return new Promise((resolve, reject) => {
      if (Platform.OS === 'android') {
        PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        )
          .then(granted => {
            this.granted = granted === PermissionsAndroid.RESULTS.GRANTED
            if (this.granted) {
              resolve()
            } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
              Alert.alert('User denied access to location services')
              reject()
            } else {
              reject()
            }
          })
          .catch(() => {
            this.granted = false
            reject()
          })
      } else {
        // If the os is IOS, don't need to check permissions
        this.granted = true
        resolve()
      }
    })
  }
  /**
   * Supposed to be called only on initial app launch. Slower than watchPosition
   */
  geolocationRequest() {
    const positionOptions = {
      enableHighAccuracy: Platform.OS === 'ios', // Use device GPS.
      timeout: 5000, // Wait max in milliseconds.
      maximumAge: Platform.OS === 'ios' ? 30000 : 0 // If the devices already has a cached reading younger than this, use it. NOTE: May cause timeout bug.
    }
    Geolocation.getCurrentPosition(
      // includes Android and iOS permission request
      position => {
        this.log(5, 'Config: getCurrentPosition: position:', position)
        this.granted = true
        this.lat = position.coords.latitude
        this.lon = position.coords.longitude
      },
      error => {
        Analytics.trackEvent('ERROR', {
          getCurrentPosition: JSON.stringify(error)
        })
        this.log(1, 'Config: getCurrentPosition: CATCH: error:', error)
      },
      positionOptions
    )
  }

  promptForLogin(navigateToLogin: () => void) {
    this.log(3, 'Config: promptForLogin.')

    Alert.alert(
      this.i18n('alertLoginToContinueTitle'),
      this.i18n('alertLoginToContinueText'),
      [
        {
          text: this.i18n('alertCancel'),
          onPress: () => {
            this.log(5, 'Config: promptForLogin: Cancelled.')
          },
          style: 'cancel'
        },
        {
          text: this.i18n('alertLogin'),
          onPress: () => {
            this.log(5, 'Config: promptForLogin: Logging in!')

            navigateToLogin()
          }
        }
      ]
    )
  }

  // =======================================================================
  // FAVORITES SORT
  // =======================================================================

  setFavoriteSortIds = (ids: number[]) => {
    this.setToStorage('favoriteIds', JSON.stringify(ids))
  }
  getFavoriteSortIds = () => {
    return this.favoriteIds ? JSON.parse(this.favoriteIds) : []
  }

  // =======================================================================
  // CART
  // =======================================================================

  setCartObject = (cart: CartsDictType, onSuccess?: () => void) => {
    this.setToStorage('cartObject', JSON.stringify(cart)).then(() => {
      if (typeof onSuccess === 'function') {
        onSuccess()
      }
      this.notifyCartListener()
    })
  }
  getCartObject = (): CartsDictType => {
    return this.cartObject ? JSON.parse(this.cartObject) : {}
  }
  cartListener: (() => void)[] = []

  // Convenience function to add to cartListener. The newListeners should be handlers (functions!).
  addCartListener = (newListener: () => void) => {
    this.log(3, 'Config: addCartListener: newListener:', newListener)
    // Toggle the existence of a listener within the cartListener array.
    const idxListener = this.cartListener.indexOf(newListener) // Check to see if the newListener is already in the cartListener list.
    this.log(
      5,
      'Config: addCartListener: idxListener:',
      idxListener,
      ' cartListener:',
      this.cartListener
    )

    if (idxListener === -1) {
      // If it doesn't exist, add it.
      const newLen = this.cartListener.push(newListener)
      return newLen - 1
    }
  }

  // Convenience function to remove from cartListener. The newListeners should be handlers (functions!).
  removeCartListener = (newListener: () => void) => {
    this.log(
      3,
      'Config: removeCartListener: newListener:',
      newListener,
      ' cartListener.length:',
      this.cartListener.length
    )
    // Toggle the existence of a listener within the cartListener array.
    const idxListener = this.cartListener.indexOf(newListener) // Check to see if the newListener is already in the cartListener list.
    this.log(5, 'Config: removeCartListener: idxListener:', idxListener)

    if (idxListener !== -1) {
      this.cartListener.splice(idxListener, 1)
    } // If it doesn't exist, add it.
    this.log(
      5,
      'Config: removeCartListener: END: cartListener.length:',
      this.cartListener.length
    )
  }

  // Convenience function to notify everyone on the cartListener list.
  notifyCartListener = () => {
    this.log(3, 'Config: notifycartListener: ')
    for (let i = 0; i < this.cartListener.length; i++) {
      if (typeof this.cartListener[i] === 'function') {
        this.cartListener[i]()
      }
    }
    this.log(5, 'Config: notifycartListener: success')
  }

  logout = () => {
    this.log(3, 'Config: logout.')

    return new Promise((resolve, _) => {
      AsyncStorage.multiRemove(this.allAsyncKeys)
        .then(() => {
          this.log(5, 'Config: logout: removeItem: then: SUCCESS.')
          for (let i = 0; i < this.allAsyncKeys.length; i++) {
            this.log(
              5,
              'Config: logout: Removing key[' + this.allAsyncKeys[i] + ']'
            )
            const key = this.allAsyncKeys[i]
            if (key === 'lang') {
              this.lang = checkLangOrDefault()
            } else {
              this[key] = ''
            }
          }
          this.profile = undefined

          resolve()
        })
        .catch(error => {
          Analytics.trackEvent('ERROR', {
            'logout: removeItem': JSON.stringify(error)
          })
          this.log(1, 'Config: logout: removeItem: CATCH: error:', error)
        })
    })
  }

  // =======================================================================
  // LANG
  // =======================================================================

  // Gets strings for the language of the given key.
  i18n = (inKey: SimpleKey, inParams?: string[]): string => {
    if (isObj(Lang[this.lang]) && Lang[this.lang].hasOwnProperty(inKey)) {
      let currString = Lang[this.lang][inKey]

      if (Array.isArray(inParams) && typeof currString !== 'object') {
        for (let i = 0; i < inParams.length; i++) {
          currString = currString.replace('{{' + i + '}}', inParams[i])
        }
      }

      return currString
    } else {
      this.log(
        5,
        'Config.i18n: STRING KEY NOT FOUND: this.lang:',
        this.lang,
        ' inKey:',
        inKey
      )
      return `${inKey} MISS`
    }
  }

  i18nFilterOption = (type: StoreCategory): string =>
    Lang[this.lang].filterOption[type]

  i18nArray = (inKey: ArrayKey): string[] => {
    return Lang[this.lang][inKey]
  }

  i18nUnitOptions = () => {
    return Lang[this.lang].unitOptions
  }

  // Formats time in the regional preference.
  i18nTime = (inString: string) => {
    let returnStr = inString

    if (
      inString !== null &&
      inString !== '' &&
      Lang[this.lang] &&
      Lang[this.lang].timeAM &&
      Lang[this.lang].timePM
    ) {
      const timeArr = inString.split(':')
      let hours = parseInt(timeArr[0], 10)

      const marker = hours >= 12 ? this.i18n('timePM') : this.i18n('timeAM') // Determine AM/PM
      hours = ((hours + 11) % 12) + 1 // Convert into 12hr format, preserving noon at 12.

      // if (this.lang === "en") {
      //     returnStr = hours + ":" + timeArr[1] + " " + marker;
      // }
      // else if (this.lang === "ko") {
      //     returnStr = marker + " " + hours + ":" + timeArr[1];
      // }
      returnStr = this.i18n('timeFormat', [
        hours.toString(),
        timeArr[1],
        marker
      ])
    } else {
      // this.log(5, "Config.i18n: TIME KEY NOT FOUND: this.lang:", this.lang);
    }

    return returnStr
  }

  // Converts the strings split by a slash. It is assumed the second part of the slash is English.
  i18nName = (inString: string): string => {
    let returnStr = ''

    if (typeof inString !== 'undefined' && inString !== null) {
      const nameSplit = inString.split('/')
      if (this.lang === 'en' && nameSplit.length > 1) {
        returnStr = nameSplit[1].trim()
      } else {
        returnStr = nameSplit[0].trim()
      }
    }

    return returnStr
  }

  // Toggling between languages.
  setLanguage(lang: SupportedLanguage) {
    if (this.lang !== lang) {
      return this.setToStorage('lang', lang)
    }
    return Promise.reject(
      new Error('This language is already active or does not exist')
    )
  }

  // =======================================================================
  // CONFIG STATE
  // =======================================================================

  //Setting to AsyncStorage regardless of its existence
  setToStorage = (
    ...args: [AllAsyncKeys, string] | [AllAsyncKeys[], string[]]
  ) => {
    const [keyToUpdate, valToUpdate] = args
    this.log(
      3,
      'Config: setToStorage: keyToUpdate:',
      keyToUpdate,
      'valToUpdate:',
      valToUpdate,
      'AsyncStorage: ',
      AsyncStorage
    )

    return new Promise((resolve, reject) => {
      if (typeof keyToUpdate === 'string' && typeof valToUpdate === 'string') {
        AsyncStorage.setItem(keyToUpdate, '' + valToUpdate)
          .then(() => {
            if (keyToUpdate === 'lang') {
              this[keyToUpdate] = (valToUpdate as SupportedLanguage) || ''
            } else {
              this[keyToUpdate] = valToUpdate
            }
            this.log(5, 'Config: setToStorage: setItem: then: SUCCESS.')
            resolve()
          })
          .catch(error => {
            Analytics.trackEvent('ERROR', {
              'setToStorage: setItem': JSON.stringify(error)
            })
            this.log(1, 'Config: setToStorage: setItem: CATCH: error:', error)
            reject()
          })
      } else if (
        typeof keyToUpdate === 'object' &&
        typeof valToUpdate === 'object'
      ) {
        // Prep the data for the multiSet.
        let newArr = []
        for (let i = 0; i < keyToUpdate.length; i++) {
          // this.log(5, "Config: setToStorage: multiSet: then: keyToUpdate:", keyToUpdate[i], "valToUpdate:", valToUpdate[i]);
          newArr.push([keyToUpdate[i], '' + valToUpdate[i]])
        }
        AsyncStorage.multiSet(newArr)
          .then(() => {
            this.log(5, 'Config: setToStorage: multiSet: then: SUCCESS.')
            // Once Async is finished, then set the Config values.
            for (let i = 0; i < keyToUpdate.length; i++) {
              const key = keyToUpdate[i]
              if (key === 'lang') {
                this[key] = (valToUpdate[i] as SupportedLanguage) || ''
              } else {
                this[key] = valToUpdate[i]
              }
            }
            resolve()
          })
          .catch(error => {
            Analytics.trackEvent('ERROR', {
              'setToStorage: multiSet': JSON.stringify(error)
            })
            this.log(1, 'Config: setToStorage: multiSet: CATCH: error:', error)
            reject()
          })
      }
    })
  }

  // =======================================================================
  // OFFERS
  // =======================================================================

  // Storage for all things coming in.
  allOffers: Store[] = []

  // Components that want to know when new things come in. Should be populated with callbacks.
  offersUpdatedListeners: (() => void)[] = []

  // Convenience function to add to offersUpdatedListeners. The newListeners should be handlers (functions!).
  addOffersUpdatedListener = (newListener: () => void) => {
    this.log(3, 'Config: addOffersUpdatedListener: newListener:', newListener)
    // Toggle the existence of a listener within the offersUpdatedListeners array.
    const idxListener = this.offersUpdatedListeners.indexOf(newListener) // Check to see if the newListener is already in the offersUpdatedListeners list.
    this.log(
      5,
      'Config: addOffersUpdatedListener: idxListener:',
      idxListener,
      ' offersUpdatedListeners:',
      this.offersUpdatedListeners
    )

    if (idxListener === -1) {
      // If it doesn't exist, add it.
      const newLen = this.offersUpdatedListeners.push(newListener)
      return newLen - 1
    }
  }

  // Convenience function to remove from offersUpdatedListeners. The newListeners should be handlers (functions!).
  removeOffersUpdatedListener = (newListener: () => void) => {
    this.log(
      3,
      'Config: removeOffersUpdatedListener: newListener:',
      newListener,
      ' offersUpdatedListeners.length:',
      this.offersUpdatedListeners.length
    )
    // Toggle the existence of a listener within the offersUpdatedListeners array.
    const idxListener = this.offersUpdatedListeners.indexOf(newListener) // Check to see if the newListener is already in the offersUpdatedListeners list.
    this.log(
      5,
      'Config: removeOffersUpdatedListener: idxListener:',
      idxListener
    )

    if (idxListener !== -1) {
      this.offersUpdatedListeners.splice(idxListener, 1)
    } // If it doesn't exist, add it.
    this.log(
      5,
      'Config: removeOffersUpdatedListener: END: offersUpdatedListeners.length:',
      this.offersUpdatedListeners.length
    )
  }

  // Convenience function to notify everyone on the offersUpdatedListeners list.
  notifyOffersUpdatedListeners = () => {
    this.log(3, 'Config: notifyOffersUpdatedListeners: ')
    for (let i = 0; i < this.offersUpdatedListeners.length; i++) {
      if (typeof this.offersUpdatedListeners[i] === 'function') {
        this.offersUpdatedListeners[i]()
      }
    }
    this.log(5, 'Config: notifyOffersUpdatedListeners: success')
  }

  applyFilters = () => {
    this.log(5, 'Config: applyFilters: this.storeFilters: ', this.storeFilters)

    const filtersParsed = JSON.parse(this.storeFilters)
    this.log(5, 'Config: applyFilters: filtersParsed: ', filtersParsed)

    let listHasOffersKR: Store[] = []
    let listHasOffersID: Store[] = []
    let listNoOffersKR: Store[] = []
    let listNoOffersID: Store[] = []
    for (let i = 0; i < this.allOffers.length; i++) {
      let thisStore = this.allOffers[i]
      let filterOut = false

      // Check if this offer is one of the enabled types.
      if (
        !filterOut &&
        !filtersParsed.storesEnabled.includes(thisStore.store_type)
      ) {
        this.log(
          5,
          'this: applyFilters: Store NOT enabled:',
          thisStore.store_name,
          thisStore.store_type
        )
        filterOut = true
      }

      // Only include stores in the favorites list.
      if (
        !filterOut &&
        filtersParsed.showFavoritesOnly &&
        !this.allFavorites.includes(thisStore.store_id)
      ) {
        this.log(
          5,
          'this: applyFilters: Store NOT a favorite:',
          thisStore.store_name,
          thisStore.store_id
        )
        filterOut = true
      }

      // Only include stores with the selected neighborhood.
      if (
        !filterOut &&
        !filtersParsed.filterLocationByMe &&
        filtersParsed.showOnlyHood !== '' &&
        thisStore.all_neighborhoods &&
        thisStore.all_neighborhoods.indexOf(filtersParsed.showOnlyHood) === -1
      ) {
        this.log(
          5,
          'this: applyFilters: Store NOT in selected neighborhood:',
          thisStore.store_name,
          thisStore.all_neighborhoods
        )
        filterOut = true
      }

      if (!filterOut) {
        thisStore.store_name = this.i18nName(thisStore.store_name) // Translate the store name before pushing, so sort works correctly by name.

        if (thisStore.cca2 === 'KR') {
          thisStore.offerInfo.offer_qty > 0
            ? listHasOffersKR.push(thisStore)
            : listNoOffersKR.push(thisStore)
        }
        if (thisStore.cca2 === 'ID') {
          thisStore.offerInfo.offer_qty > 0
            ? listHasOffersID.push(thisStore)
            : listNoOffersID.push(thisStore)
        }
      }
    }

    listHasOffersKR.sort(this.storeDistanceSort) // Sorting by distance.
    listHasOffersID.sort(this.storeDistanceSort) // Sorting by distance.
    listNoOffersKR.sort(this.storeDistanceSort) // Sorting by distance.
    listNoOffersID.sort(this.storeDistanceSort)

    if (filtersParsed.showAvailableOnly) {
      if (
        listNoOffersID[0] &&
        listNoOffersKR[0] &&
        listNoOffersID[0].distance < listNoOffersKR[0].distance
      ) {
        this.allOffers = [...listHasOffersID, ...listHasOffersKR]
      } else {
        this.allOffers = [...listHasOffersKR, ...listHasOffersID]
      }
      // this.allOffers.sort(this.storeDistanceSort) // this overrides the sort we made earlier
    } else {
      if (
        listNoOffersID[0] &&
        listNoOffersKR[0] &&
        listNoOffersID[0].distance < listNoOffersKR[0].distance
      ) {
        this.allOffers = [
          ...listHasOffersID,
          ...listNoOffersID,
          ...listHasOffersKR,
          ...listNoOffersKR
        ]
      } else {
        this.allOffers = [
          ...listHasOffersKR,
          ...listNoOffersKR,
          ...listHasOffersID,
          ...listNoOffersID
        ]
      }

      // .sort((a, b) => a.distance - b.distance)
      // this.allOffers.sort((a: Store[], b: Store[]) => a[0].distance - b[0].distance)
    }
  }
  applyFiltersGL = (passedStores: StoreGL[]) => {
    let resultStores: StoreGL[] = []
    this.log(5, 'Config: applyFilters: this.storeFilters: ', this.storeFilters)

    const filtersParsed = JSON.parse(this.storeFilters)
    this.log(5, 'Config: applyFilters: filtersParsed: ', filtersParsed)

    let listHasOffersKR: StoreGL[] = []
    let listHasOffersID: StoreGL[] = []
    let listNoOffersKR: StoreGL[] = []
    let listNoOffersID: StoreGL[] = []
    for (let i = 0; i < passedStores.length; i++) {
      let thisStore = passedStores[i]
      let filterOut = false

      // Only include stores in the favorites list.
      if (
        !filterOut &&
        filtersParsed.showFavoritesOnly &&
        !this.allFavorites.includes(thisStore.id)
      ) {
        this.log(
          5,
          'this: applyFilters: Store NOT a favorite:',
          thisStore.name,
          thisStore.id
        )
        filterOut = true
      }

      // Only include stores with the selected neighborhood.
      if (
        !filterOut &&
        !filtersParsed.filterLocationByMe &&
        filtersParsed.showOnlyHood !== '' &&
        thisStore.neighborhoodIds &&
        thisStore.neighborhoodIds.indexOf(filtersParsed.showOnlyHood) === -1
      ) {
        this.log(
          5,
          'this: applyFilters: Store NOT in selected neighborhood:',
          thisStore.name,
          thisStore.neighborhoodIds
        )
        filterOut = true
      }

      if (!filterOut) {
        console.log('thisStore ', thisStore)
        console.log(
          'thisStore.availableOfferStats ',
          thisStore.availableOfferStats
        )
        // thisStore.name = this.i18nName(thisStore.store_name) // Translate the store name before pushing, so sort works correctly by name.

        if (thisStore.country.cca2 === 'KR') {
          thisStore.availableOfferStats &&
          thisStore.availableOfferStats.count > 0
            ? listHasOffersKR.push(thisStore)
            : listNoOffersKR.push(thisStore)
        }
        if (thisStore.country.cca2 === 'ID') {
          thisStore.availableOfferStats &&
          thisStore.availableOfferStats.count > 0
            ? listHasOffersID.push(thisStore)
            : listNoOffersID.push(thisStore)
        }
      }
    }

    listHasOffersKR.sort(this.storeDistanceSortGL) // Sorting by distance.
    listHasOffersID.sort(this.storeDistanceSortGL) // Sorting by distance.
    listNoOffersKR.sort(this.storeDistanceSortGL) // Sorting by distance.
    listNoOffersID.sort(this.storeDistanceSortGL)

    if (filtersParsed.showAvailableOnly) {
      if (
        listNoOffersID[0] &&
        listNoOffersKR[0] &&
        new StoreMethods(listNoOffersID[0]).getDistance() <
          new StoreMethods(listNoOffersKR[0]).getDistance()
      ) {
        resultStores = [...listHasOffersID, ...listHasOffersKR]
      } else {
        resultStores = [...listHasOffersKR, ...listHasOffersID]
      }
      // resultStores.sort(this.storeDistanceSort) // this overrides the sort we made earlier
    } else {
      if (
        listNoOffersID[0] &&
        listNoOffersKR[0] &&
        new StoreMethods(listNoOffersID[0]).getDistance() <
          new StoreMethods(listNoOffersKR[0]).getDistance()
      ) {
        resultStores = [
          ...listHasOffersID,
          ...listNoOffersID,
          ...listHasOffersKR,
          ...listNoOffersKR
        ]
      } else {
        resultStores = [
          ...listHasOffersKR,
          ...listNoOffersKR,
          ...listHasOffersID,
          ...listNoOffersID
        ]
      }
    }
    return resultStores
  }

  storeDistanceSort(a: Store, b: Store) {
    return a.distance - b.distance
  }
  storeDistanceSortGL(a: StoreGL, b: StoreGL) {
    return new StoreMethods(a).getDistance() - new StoreMethods(b).getDistance()
  }

  // =======================================================================
  // FAVORITES
  // =======================================================================

  // Storage for all things coming in.
  allFavorites: number[] = []

  // // Components that want to know when new things come in. Should be populated with callbacks.
  favoritesListeners: (() => void)[] = []

  // // Convenience function to add to uploadsListUpdated. The newListeners should be handlers (functions!).
  addFavoritesListener = (newListener: () => void) => {
    this.log(3, 'Config: addFavoritesListener: newListener:', newListener)
    // Toggle the existence of a listener within the favoritesListeners array.
    const idxListener = this.favoritesListeners.indexOf(newListener) // Check to see if the newListener is already in the favoritesListeners list.
    this.log(
      5,
      'Config: addFavoritesListener: idxListener:',
      idxListener,
      ' favoritesListeners:',
      this.favoritesListeners
    )

    if (idxListener === -1) {
      // If it doesn't exist, add it.
      const newLen = this.favoritesListeners.push(newListener)
      return newLen - 1 // Return the index of the new listener.
    }
  }

  // // Convenience function to remove from favoritesListeners. The newListeners should be handlers (functions!).
  removeFavoritesListener = (newListener: () => void) => {
    this.log(
      3,
      'Config: removeFavoritesListener: newListener:',
      newListener,
      ' favoritesListeners.length:',
      this.favoritesListeners.length
    )
    // Toggle the existence of a listener within the favoritesListeners array.
    const idxListener = this.favoritesListeners.indexOf(newListener) // Check to see if the newListener is already in the favoritesListeners list.
    this.log(5, 'Config: removeFavoritesListener: idxListener:', idxListener)

    if (idxListener !== -1) {
      this.favoritesListeners.splice(idxListener, 1)
    } // If it doesn't exist, add it.
    this.log(
      5,
      'Config: removeFavoritesListener: END: favoritesListeners.length:',
      this.favoritesListeners.length
    )
  }

  // // Convenience function to notify everyone on the favoritesListeners list.
  notifyFavoritesListeners = () => {
    this.log(3, 'Config: notifyFavoritesListeners.')
    for (let i = 0; i < this.favoritesListeners.length; i++) {
      if (typeof this.favoritesListeners[i] === 'function') {
        this.favoritesListeners[i]()
      }
    }
  }

  // =======================================================================
  // NOTIFICATIONS
  // =======================================================================

  // // Components that want to know when new things come in. Should be populated with callbacks.
  notificationsListeners: ((data: Notification) => void)[] = []

  // // Convenience function to add to uploadsListUpdated. The newListeners should be handlers (functions!).
  addNotificationsListener = (newListener: (data: Notification) => void) => {
    this.log(3, 'Config: addNotificationsListener: newListener:', newListener)
    // Toggle the existence of a listener within the notificationsListeners array.
    const idxListener = this.notificationsListeners.indexOf(newListener) // Check to see if the newListener is already in the notificationsListeners list.
    this.log(
      5,
      'Config: addNotificationsListener: idxListener:',
      idxListener,
      ' notificationsListeners:',
      this.notificationsListeners
    )

    if (idxListener === -1) {
      // If it doesn't exist, add it.
      const newLen = this.notificationsListeners.push(newListener)
      return newLen - 1 // Return the index of the new listener.
    }
  }

  // // Convenience function to remove from notificationsListeners. The newListeners should be handlers (functions!).
  removeNotificationsListener = (newListener: (data: Notification) => void) => {
    this.log(
      3,
      'Config: removeNotificationsListener: newListener:',
      newListener,
      ' notificationsListeners.length:',
      this.notificationsListeners.length
    )
    // Toggle the existence of a listener within the notificationsListeners array.
    const idxListener = this.notificationsListeners.indexOf(newListener) // Check to see if the newListener is already in the notificationsListeners list.
    this.log(
      5,
      'Config: removeNotificationsListener: idxListener:',
      idxListener
    )

    if (idxListener !== -1) {
      this.notificationsListeners.splice(idxListener, 1)
    } // If it doesn't exist, add it.
    this.log(
      5,
      'Config: removeNotificationsListener: END: notificationsListeners.length:',
      this.notificationsListeners.length
    )
  }

  // // Convenience function to notify everyone on the notificationsListeners list.
  notifyNotificationsListeners = (data: Notification) => {
    this.log(3, 'Config: notifyNotificationsListeners.')
    for (let i = 0; i < this.notificationsListeners.length; i++) {
      if (typeof this.notificationsListeners[i] === 'function') {
        this.notificationsListeners[i](data)
      }
    }
  }

  // =======================================================================
  // UTILITY
  // =======================================================================

  // Considating all logging here to allow for custom handling of logging.
  // TODO: Maybe add file logging for production? Maybe send errors to API for remote diagnosis?
  log = (inLevel: number, ...inMessage: any[]) => {
    if (inLevel <= this.LOG_LEVEL) {
      console.log(...inMessage)
    }
  }

  // Just returns a date in the ISO (YYYY-MM-DD) format.
  formatISODate() {
    const inDate = new Date()
    const d = new Date(inDate)

    let month = '' + (d.getMonth() + 1)
    if (month.length < 2) {
      month = '0' + month
    }

    let day = '' + d.getDate()
    if (day.length < 2) {
      day = '0' + day
    }

    const year = d.getFullYear()

    return [year, month, day].join('-')
  }

  // Returns a date (today) with the given String hh:mm time. The second parameter is option, if a certain Date
  // should be used for the time. The hours/minutes of the second parameter will be overwritten.
  getDateWithTime(inTimeStr: string) {
    let newDate = new Date()

    if (
      typeof inTimeStr !== 'undefined' &&
      inTimeStr !== null &&
      inTimeStr !== ''
    ) {
      const timeArr = inTimeStr.split(':')
      const hour = parseInt(timeArr[0], 10)
      const minute = parseInt(timeArr[1], 10)

      newDate.setHours(hour)
      newDate.setMinutes(minute)
    }

    return newDate
  }

  /**
   * @param {string} UTCTimeStr : "YYYY-MM-DD hh:mm:ss"
   * @description : convert UTC time to local time
   */
  convertUTCDateToLocalDate(UTCTimeStr: string) {
    // Datetime string from the server is in UTC but the app assumes it's local time
    // So you have to add time zone first and then format it into ISO8601.
    return new Date(UTCTimeStr.trim().replace(' ', 'T') + 'Z').toJSON()
  }
  convertUTCtoLocalTime = ({
    timeStr,
    withSeconds,
    is24Format,
    onlyDate
  }: {
    timeStr: string
    withSeconds?: boolean
    is24Format?: boolean
    onlyDate?: boolean
  }) => {
    // Remove offset +00:00 from timeStr in case of XRP.
    const timeString = String(timeStr)
    let time: RegExpMatchArray | null | string = timeString.match(/\+.*/)
    if (time) {
      time = timeString.replace(time[0], '')
    } else {
      time = timeString
    }
    const UTC = time.includes('Z') ? time : time + 'Z'
    const date = new Date(UTC)
    const dateOnly = date.toLocaleDateString().replace(/\//gi, '-')
    let localeTime = date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: !is24Format
    })
    if (withSeconds) {
      localeTime = date.toLocaleTimeString()
    }
    return onlyDate ? dateOnly : dateOnly + ' ' + localeTime
  }
  /**
   * @param {string} dateString
   * @description : convert ISO8601 date to SQL format one
   */
  convertISO8601ToSQLDate(dateString: string) {
    this.log(5, 'Config: convertISO8601ToSQLDate: dateString', dateString)
    let dateObj = new Date(dateString)
    return dateObj
      .toISOString()
      .slice(0, 19)
      .replace('T', ' ')
      .trim()
  }
}

export default new Config()
