import React from 'react'
import {MainStackScreenProps} from 'src/navigation'
import ShareFood from './components/ShareFood'
import ShareNonfood from './components/ShareNonfood'

type Props = MainStackScreenProps<'ShareItemsScreen'>
const ShareItemsScreen = (props: Props) => {
  const {navigation, route} = props
  if (route.params.itemType === 'FOOD') {
    return <ShareFood navigation={navigation} />
  }
  return <ShareNonfood navigation={navigation} />
}
export default ShareItemsScreen
