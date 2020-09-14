import React from 'react'
import PaidItems from './components/PaidItems'
import {DamogoPlusTabScreenProps} from 'src/navigation'
import {freeItems} from 'src/screens/damogoplus/FreeItems/data/fakeData'

export type FreeItemsScreenNavigation = Props['navigation']
type Props = DamogoPlusTabScreenProps<'PaidItemsScreen'>

const PaidItemsScreen = ({navigation}: Props) => {
  // API fetching is done in this component and result data is passed to presentation component

  return <PaidItems data={freeItems} navigation={navigation} />
}

export default PaidItemsScreen
