import React from 'react'
import {useRegionalStoresQuery} from 'src/apollo/generated'
import LoadingPopup from 'src/components/LoadingPopup'
import Config from 'src/config/Config'
import {getStoreParameters} from 'src/helpers'
import {DamogoTabScreenProps} from 'src/navigation'
import StoresMap, {region} from './components/StoresMapGL'

function StoresMapScreen(props: DamogoTabScreenProps<'StoresMap'>) {
  console.log('map screen')
  const {data, refetch, variables} = useRegionalStoresQuery({
    notifyOnNetworkStatusChange: true,
    variables: {
      parameters: getStoreParameters(),
      region: region
    }
  })
  const refreshList = (onSuccess?: () => void) => {
    refetch({
      parameters: {
        ...variables!.parameters,
        storeCategories: JSON.parse(Config.storeFilters).storesEnabled,
        search: Config.filterSearch
      }
    }).then(() => {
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
