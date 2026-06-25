import type { MutableRefObject, Ref, RefCallback } from 'react'

type PossibleRef<T> = Ref<T> | undefined

/**
 * Sets a ref value, handling both callback refs and object refs.
 */
const setRef = <T>(ref: PossibleRef<T>, value: T): void => {
  if (typeof ref === 'function') {
    ref(value)
  } else if (ref !== null && ref !== undefined) {
    ;(ref as MutableRefObject<T>).current = value
  }
}

/**
 * Composes multiple refs into a single ref callback.
 * Useful when you need to pass multiple refs to a single element.
 */
export const composeRefs = <T>(...refs: PossibleRef<T>[]): RefCallback<T> => {
  return (node: T) => {
    refs.forEach((ref) => setRef(ref, node))
  }
}

/**
 * Creates a composed ref that can be used with forwardRef.
 */
export const useComposedRefs = <T>(...refs: PossibleRef<T>[]): RefCallback<T> => {
  return composeRefs(...refs)
}
