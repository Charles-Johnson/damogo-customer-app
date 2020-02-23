declare module 'react-navigation' {
  export const NavigationActions: {
    navigate<U>(
      options: {routeName: string; params?: U},
      key?: number
    ): {
      type: 'Navigation/NAVIGATE'
      routeName: string
      params?: U
      key?: number
    }
  }
}

declare module '*.svg' {
  import {SvgProps} from 'react-native-svg'
  const content: React.FC<SvgProps>
  export default content
}
