import React from 'react'
import {useRegionalStoresQuery} from 'src/apollo/generated'
import LoadingPopup from 'src/components/LoadingPopup'
import Config from 'src/config/Config'
import {getStoreParameters} from 'src/helpers'
import {DamogoTabScreenProps} from 'src/navigation'
import StoresMap, {region} from './components/StoresMapGL'
import {Region} from 'react-native-maps'

function StoresMapScreen(props: DamogoTabScreenProps<'StoresMap'>) {
  console.log('map screen')
  const {data, refetch, variables} = useRegionalStoresQuery({
    notifyOnNetworkStatusChange: true,
    variables: {
      parameters: getStoreParameters(),
      region: region
    }
  })
  console.log('data', data)
  const refreshList = (region: Region, onSuccess?: () => void) => {
    refetch({
      parameters: {
        ...variables!.parameters,
        storeCategories: JSON.parse(Config.storeFilters).storesEnabled,
        search: Config.filterSearch
      },
      region
    }).then(res => {
      console.log('refresh result', res)
      onSuccess && onSuccess()
    })
  }
  if (!data) {
    return <LoadingPopup />
  }
  return (
    <StoresMap
      {...props}
      stores={data.regionalStores || []}
      refetch={refreshList}
    />
  )
}

export default StoresMapScreen
