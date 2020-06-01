import {useRef, useEffect} from 'react'
import equal from '../utils/fastDeepEqual'

export const useEffectDeep = (effectFunc, deps) => {
  const isFirst = useRef(true)
  const prevDeps = useRef(deps)

  useEffect(() => {
    const isSame = prevDeps.current.every((obj, index) =>
      equal(obj, deps[index])
    )
    if (isFirst.current || !isSame) {
      effectFunc()
    }
    isFirst.current = false
    prevDeps.current = deps
  }, deps)
}
