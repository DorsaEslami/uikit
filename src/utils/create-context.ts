import { createContext as createReactContext, useContext as useReactContext } from 'react'
import type { Context, Provider } from 'react'

interface CreateContextOptions<T> {
  name: string
  defaultValue?: T
  strict?: boolean
}

interface CreateContextReturn<T> {
  Provider: Provider<T>
  useContext: () => T
  Context: Context<T>
}

/**
 * Creates a React context with a custom hook for consuming it.
 * Provides better error messages and optional strict mode.
 */
export const createContext = <T>({
  name,
  defaultValue,
  strict = true,
}: CreateContextOptions<T>): CreateContextReturn<T> => {
  const Context = createReactContext<T | undefined>(defaultValue)
  Context.displayName = name
  const useContext = (): T => {
    const context = useReactContext(Context)
    if (context === undefined && strict) {
      throw new Error(`use${name} must be used within a ${name}Provider`)
    }
    return context as T
  }
  return {
    Provider: Context.Provider as Provider<T>,
    useContext,
    Context: Context as Context<T>,
  }
}
