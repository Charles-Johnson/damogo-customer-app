import React from 'react'
import {DamogoPlusTabScreenProps} from 'src/navigation'
import ShareFood from './components/ShareFood'
import ShareNonfood from './components/ShareNonfood'

type Props = DamogoPlusTabScreenProps<'ShareItemsScreen'>
const ShareItemsScreen = (props: Props) => {
  const {navigation, route} = props
  if (route.params.itemType === 'FOOD') {
    return <ShareFood navigation={navigation} />
  }
  return <ShareNonfood navigation={navigation} />
}
export default ShareItemsScreen
