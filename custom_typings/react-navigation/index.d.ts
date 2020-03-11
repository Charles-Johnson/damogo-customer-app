declare module 'react-navigation' {
  export type Action<U> = {
    type: 'Navigation/NAVIGATE'
    routeName: string
    params?: U
    key?: number
  }
  export const NavigationActions: {
    navigate<U>(
      options: {routeName: string; params?: U},
      key?: number
    ): Action<U>
  }
  export const StackActions: {
    reset<U>(options: {index: number; actions: Action<U>[]}): Action<U>
  }
}

declare module '*.svg' {
  import {SvgProps} from 'react-native-svg'
  const content: React.FC<SvgProps>
  export default content
}
