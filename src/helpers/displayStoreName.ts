import {StoreMapFieldsFragment} from 'src/apollo/generated'
import Config from 'src/config/Config'

function displayStoreName(name: StoreMapFieldsFragment['name']): string {
  if (Config.lang === 'ko') {
    return name.korean || name.latin || ''
  } else {
    return name.latin || name.korean || ''
  }
}

export default displayStoreName
