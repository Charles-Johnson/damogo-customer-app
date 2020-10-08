import React from 'react'
import FreeItems from './components/FreeItems'
import {DamogoPlusTabScreenProps} from 'src/navigation'
import {freeItems} from './data/fakeData'

export type FreeItemsScreenNavigation = Props['navigation']
type Props = DamogoPlusTabScreenProps<'FreeItemsScreen'>

const FreeItemsScreen = ({navigation}: Props) => {
  // API fetching is done in this component and result data is passed to presentation component

  return <FreeItems data={freeItems} navigation={navigation} />
}

export default FreeItemsScreen
