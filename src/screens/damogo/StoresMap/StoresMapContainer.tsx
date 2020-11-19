import React, {useRef} from 'react'
import {useRegionalStoresQuery} from 'src/apollo/generated'
import Config from 'src/config/Config'
import {getStoreParameters} from 'src/helpers'
import {DamogoTabScreenProps} from 'src/navigation'
import StoresMap, {reg} from './components/StoresMapGL'
import {Region} from 'react-native-maps'
import {hasObjData} from 'src/utils/objectUtils'
import LoadingPopup from 'src/components/LoadingPopup'

function StoresMapScreen(props: DamogoTabScreenProps<'StoresMap'>) {
  const alreadyLoaded = useRef(false)
  const {data, refetch, variables, loading} = useRegionalStoresQuery({
    notifyOnNetworkStatusChange: true,
    variables: {
      parameters: getStoreParameters(),
      region: reg
    }
  })
  const refreshList = (region?: Region, onSuccess?: () => void) => {
    alreadyLoaded.current = true
    Config.filterSearch = Config.filterSearch.trim()
    const vars = {
      parameters: {
        ...variables!.parameters,
        storeCategories: JSON.parse(Config.storeFilters).storesEnabled,
        search: Config.filterSearch
      },
      region: region || hasObjData(variables!.region) ? variables!.region : reg
    }
    refetch(vars).then(res => {
      Config.log(5, 'refetched stores', res)
      onSuccess && onSuccess()
    })
  }
  if (loading && !data && !alreadyLoaded.current) {
    return <LoadingPopup />
  }
  return (
    <StoresMap
      {...props}
      stores={(data && data.regionalStores) || []}
      refreshList={refreshList}
    />
  )
}

export default StoresMapScreen
